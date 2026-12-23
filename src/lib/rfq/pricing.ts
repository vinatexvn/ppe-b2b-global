/**
 * Pure RFQ line quantity and SKU-total MOQ (300 pcs) validation.
 * No prices are computed or exposed on the public storefront; quotations are priced offline.
 *
 * Rules
 * - A line quantity must be a positive whole number and a multiple of the SKU's orderIncrement.
 * - MOQ (300 pcs) is decided on the SKU TOTAL: all lines of one SKU (sizes, colours) added together.
 */
import type { PpeSku } from "@/data/ppe-schema";

export type QuantityIssueCode =
  | "NOT_INTEGER"
  | "NOT_POSITIVE"
  | "BELOW_MOQ"
  | "NOT_MULTIPLE_OF_INCREMENT"
  | "UNKNOWN_SKU";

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

export interface SkuSummary {
  readonly sku: string;
  readonly totalQuantity: number;
  readonly moq: number;
}

export type OrderPriceResult =
  | {
      readonly ok: true;
      readonly lines: readonly OrderLine[];
      readonly skus: readonly SkuSummary[];
      readonly totalUnits: number;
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
        message: `${p.sku} is packed in multiples of ${p.orderIncrement} pcs; requested ${quantity}.`,
      },
    ];
  }
  return [];
}

/** Checks a SKU total against the 300 pcs MOQ. */
export function validateMoq(p: PpeSku, totalQuantity: number): QuantityIssue[] {
  return totalQuantity < p.moq
    ? [
        {
          code: "BELOW_MOQ",
          sku: p.sku,
          message: `${p.sku} has a minimum order of ${p.moq} ${p.uom} across all sizes and colours; requested ${totalQuantity}.`,
        },
      ]
    : [];
}

/** Adds line quantities per SKU, keeping first-seen order. */
export function totalsBySku(lines: readonly OrderLine[]): Map<string, number> {
  const totals = new Map<string, number>();
  for (const l of lines) totals.set(l.sku, (totals.get(l.sku) ?? 0) + l.quantity);
  return totals;
}

/**
 * Validates all lines and SKU MOQ totals for an offline-quoted RFQ order.
 */
export function priceOrder(
  lines: readonly OrderLine[],
  lookup: (sku: string) => PpeSku | undefined,
): OrderPriceResult {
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
    if (moqIssues.length > 0) {
      issues.push(...moqIssues);
      continue;
    }
    skus.push({
      sku: code,
      totalQuantity: total,
      moq: p.moq,
    });
  }
  if (issues.length > 0) return { ok: false, issues };

  const cleanLines = lines.map((l): OrderLine => ({ ...l }));
  const totalUnits = cleanLines.reduce((sum, l) => sum + l.quantity, 0);
  return { ok: true, lines: cleanLines, skus, totalUnits };
}
