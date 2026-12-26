/**
 * Compares a draft quote with the items the buyer asked for (crm_rfqs.items), per SKU total.
 * Rules: docs/specs/003-draft-quote-sku-match.md.
 */
import type { QuoteLineMismatchV1 } from "../../../contracts/draft-quote";
import { totalsBySku, type OrderLine } from "./pricing";

function storedLines(lines: unknown, source: string): OrderLine[] {
  if (!Array.isArray(lines) || lines.length === 0) throw new Error(`${source} has no lines`);
  return lines.map((item: unknown, i) => {
    const { sku, quantity } = (item ?? {}) as Record<string, unknown>;
    if (typeof sku !== "string" || !sku || !Number.isSafeInteger(quantity) || (quantity as number) <= 0) {
      throw new Error(`${source}[${i}] has no valid sku and quantity`);
    }
    return { sku, quantity: quantity as number };
  });
}

/** Reads crm_rfqs.items; throws when damaged, because skipping the check would hide it. */
export function storedRfqItems(items: unknown): OrderLine[] {
  return storedLines(items, "crm_rfqs.items");
}

/** Reads the lines of crm_rfqs.draft_quote; throws when damaged, like storedRfqItems. */
export function storedQuoteLines(draft: unknown): OrderLine[] {
  const { lines } = (draft ?? {}) as Record<string, unknown>;
  return storedLines(lines, "crm_rfqs.draft_quote.lines");
}

/** Every SKU that differs: those of the RFQ first, then the ones only the quote has. */
export function quoteMismatches(
  requested: readonly OrderLine[],
  quoted: readonly OrderLine[],
): QuoteLineMismatchV1[] {
  const want = totalsBySku(requested);
  const have = totalsBySku(quoted);
  const mismatches: QuoteLineMismatchV1[] = [];
  for (const [sku, requestedQuantity] of want) {
    const quotedQuantity = have.get(sku) ?? 0;
    if (quotedQuantity === requestedQuantity) continue;
    const code = have.has(sku) ? "QUANTITY_MISMATCH" : "MISSING_SKU";
    mismatches.push({ code, sku, requestedQuantity, quotedQuantity });
  }
  for (const [sku, quotedQuantity] of have) {
    if (!want.has(sku)) {
      mismatches.push({ code: "UNEXPECTED_SKU", sku, requestedQuantity: 0, quotedQuantity });
    }
  }
  return mismatches;
}
