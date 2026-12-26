/**
 * Pure RFQ line quantity and SKU-total MOQ (300 pcs) validation, and draft quote totals.
 * No prices are computed or exposed on the public storefront; quotations are priced offline, and
 * priceQuote only does the arithmetic of the unit prices the export desk enters.
 *
 * Rules
 * - A line quantity must be a positive whole number and a multiple of the SKU's orderIncrement.
 * - MOQ (300 pcs) is decided on the SKU TOTAL: all lines of one SKU (sizes, colours) added together.
 */
import type { PpeSku } from "@/data/ppe-schema";
import {
  CURRENCY_DECIMALS,
  type DraftQuoteInputV1,
  type DraftQuoteV1,
  type QuoteCurrency,
} from "../../../contracts/draft-quote";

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

// ---------------------------------------------------------------- draft quotes

const UNIT_PRICE_DECIMALS = 4;

/** "22.8" with 2 decimals → 2280n; undefined unless it is a plain non-negative decimal. */
export function parseAmount(raw: unknown, decimals: number): bigint | undefined {
  if (typeof raw !== "string") return undefined;
  const m = /^(0|[1-9]\d{0,11})(?:\.(\d+))?$/.exec(raw);
  const fraction = m?.[2] ?? "";
  if (!m || fraction.length > decimals) return undefined;
  return BigInt(`${m[1]}${fraction.padEnd(decimals, "0")}`);
}

export function parseUnitPrice(raw: unknown): bigint | undefined {
  return parseAmount(raw, UNIT_PRICE_DECIMALS);
}

function formatAmount(minor: bigint, decimals: number): string {
  if (decimals === 0) return String(minor);
  const digits = String(minor).padStart(decimals + 1, "0");
  return `${digits.slice(0, -decimals)}.${digits.slice(-decimals)}`;
}

function required(amount: bigint | undefined): bigint {
  if (amount === undefined) throw new Error("priceQuote needs validated amounts");
  return amount;
}

export function currencyDecimals(currency: QuoteCurrency): number {
  return CURRENCY_DECIMALS[currency];
}

/**
 * Line totals, charges and total of a quote in exact integer arithmetic.
 * The caller's own `total` is not used; compare it with the result.
 */
export function priceQuote(
  q: Pick<DraftQuoteInputV1, "currency" | "lines" | "charges">,
): Pick<DraftQuoteV1, "lines" | "charges" | "total"> {
  const decimals = currencyDecimals(q.currency);
  const divisor = 10n ** BigInt(UNIT_PRICE_DECIMALS - decimals);
  let total = 0n;
  const lines = q.lines.map(({ sku, quantity, unitPrice }) => {
    const exact = BigInt(quantity) * required(parseUnitPrice(unitPrice));
    const lineTotal = (exact + divisor / 2n) / divisor; // half up
    total += lineTotal;
    return { sku, quantity, unitPrice, lineTotal: formatAmount(lineTotal, decimals) };
  });
  const charges = (q.charges ?? []).map(({ label, amount }) => {
    const minor = required(parseAmount(amount, decimals));
    total += minor;
    return { label, amount: formatAmount(minor, decimals) };
  });
  return { lines, charges, total: formatAmount(total, decimals) };
}
