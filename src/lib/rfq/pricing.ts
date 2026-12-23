/**
 * Pure tiered pricing and MOQ checks. No I/O, no clock, no globals:
 * SKU records come in as arguments (or through the `lookup` parameter).
 *
 * Rules
 * - A line quantity must be a positive whole number and a multiple of the SKU's orderIncrement.
 * - MOQ and price tier are decided on the SKU TOTAL: all lines of one SKU (sizes, colours) added together.
 * - Money is integer US cents.
 */
import type { PpeSku, PriceTier } from "@/data/ppe-schema";

export type QuantityIssueCode = "NOT_INTEGER" | "NOT_POSITIVE" | "BELOW_MOQ" | "NOT_MULTIPLE_OF_INCREMENT" | "UNKNOWN_SKU";

export interface QuantityIssue {
  readonly code: QuantityIssueCode;
  readonly sku: string;
  readonly message: string;
}

export interface OrderLine {
  readonly sku: string;
  readonly quantity: number;
  readonly size?: string;
  readonly color?: string;
}

export interface PricedLine extends OrderLine {
  readonly unitPriceCents: number;
  readonly lineTotalCents: number;
}

export interface SkuSummary {
  readonly sku: string;
  readonly totalQuantity: number;
  readonly unitPriceCents: number;
  /** minQty of the tier applied. */
  readonly tierMinQty: number;
  /** Next cheaper tier, for "add N more to reach X". Null at the top tier. */
  readonly nextTier: PriceTier | null;
}

export type OrderPriceResult =
  | {
      readonly ok: true;
      readonly lines: readonly PricedLine[];
      readonly skus: readonly SkuSummary[];
      readonly totalCents: number;
    }
  | { readonly ok: false; readonly issues: readonly QuantityIssue[] };

/** Checks one line: whole, positive, multiple of the pack size. MOQ is NOT checked here. */
export function validateLineQuantity(p: PpeSku, quantity: number): QuantityIssue[] {
  if (!Number.isInteger(quantity)) {
    return [{ code: "NOT_INTEGER", sku: p.sku, message: `Quantity for ${p.sku} must be a whole number.` }];
  }
  if (quantity <= 0) {
    return [{ code: "NOT_POSITIVE", sku: p.sku, message: `Quantity for ${p.sku} must be greater than 0.` }];
  }
  if (quantity % p.orderIncrement !== 0) {
    return [
      {
        code: "NOT_MULTIPLE_OF_INCREMENT",
        sku: p.sku,
        message: `${p.sku} is packed in multiples of ${p.orderIncrement}; requested ${quantity}.`,
      },
    ];
  }
  return [];
}

/** Checks a SKU total against the MOQ. */
export function validateMoq(p: PpeSku, totalQuantity: number): QuantityIssue[] {
  return totalQuantity < p.moq
    ? [
        {
          code: "BELOW_MOQ",
          sku: p.sku,
          message: `${p.sku} has a minimum order of ${p.moq} ${p.uom}s across all sizes and colours; requested ${totalQuantity}.`,
        },
      ]
    : [];
}

/** Highest tier whose minQty <= quantity, or null below the first tier. Tiers need not be sorted. */
export function tierFor(tiers: readonly PriceTier[], quantity: number): PriceTier | null {
  let best: PriceTier | null = null;
  for (const t of tiers) {
    if (t.minQty <= quantity && (best === null || t.minQty > best.minQty)) best = t;
  }
  return best;
}

/** Lowest tier whose minQty > quantity, or null when already at the top tier. */
export function nextTierAfter(tiers: readonly PriceTier[], quantity: number): PriceTier | null {
  let next: PriceTier | null = null;
  for (const t of tiers) {
    if (t.minQty > quantity && (next === null || t.minQty < next.minQty)) next = t;
  }
  return next;
}

/** Adds line quantities per SKU, keeping first-seen order. */
export function totalsBySku(lines: readonly OrderLine[]): Map<string, number> {
  const totals = new Map<string, number>();
  for (const l of lines) totals.set(l.sku, (totals.get(l.sku) ?? 0) + l.quantity);
  return totals;
}

/**
 * Prices a whole order, or returns every reason it cannot be ordered.
 * `lookup` resolves SKU codes; pass the catalogue's `findSku`.
 */
export function priceOrder(lines: readonly OrderLine[], lookup: (sku: string) => PpeSku | undefined): OrderPriceResult {
  const issues: QuantityIssue[] = [];
  for (const l of lines) {
    const p = lookup(l.sku);
    if (!p) issues.push({ code: "UNKNOWN_SKU", sku: l.sku, message: `Unknown SKU "${l.sku}".` });
    else issues.push(...validateLineQuantity(p, l.quantity));
  }
  if (lines.length === 0) issues.push({ code: "NOT_POSITIVE", sku: "", message: "Order has no lines." });
  if (issues.length > 0) return { ok: false, issues };

  const skus: SkuSummary[] = [];
  for (const [code, total] of totalsBySku(lines)) {
    const p = lookup(code) as PpeSku;
    const moqIssues = validateMoq(p, total);
    const tier = tierFor(p.priceTiers, total);
    if (moqIssues.length > 0 || tier === null) {
      issues.push(...(moqIssues.length > 0 ? moqIssues : [{ code: "BELOW_MOQ" as const, sku: code, message: `${code} has no price for ${total}.` }]));
      continue;
    }
    skus.push({
      sku: code,
      totalQuantity: total,
      unitPriceCents: tier.unitPriceCents,
      tierMinQty: tier.minQty,
      nextTier: nextTierAfter(p.priceTiers, total),
    });
  }
  if (issues.length > 0) return { ok: false, issues };

  const unit = new Map(skus.map((s) => [s.sku, s.unitPriceCents]));
  const priced = lines.map((l): PricedLine => {
    const unitPriceCents = unit.get(l.sku) as number;
    return { ...l, unitPriceCents, lineTotalCents: unitPriceCents * l.quantity };
  });
  return { ok: true, lines: priced, skus, totalCents: priced.reduce((sum, l) => sum + l.lineTotalCents, 0) };
}
