/**
 * Data contract of a draft quote: the body of POST /api/internal/rfq/draft-quote, and the value
 * stored in crm_rfqs.draft_quote and copied to erp_orders.snapshot_quote on approval.
 * Self-contained: do not import from src/. A breaking change needs a new schemaVersion.
 *
 * Amounts are decimal strings without separators, e.g. "6840.00", never JSON numbers.
 * lineTotal = quantity × unitPrice, rounded half up to the currency's decimals.
 * total     = sum of lineTotal + sum of charges. Discounts are given as net unit prices.
 */

export type QuoteCurrency = "USD" | "EUR" | "VND";

/** Decimals of lineTotal, charges and total. A unitPrice may have up to 4 in any currency. */
export const CURRENCY_DECIMALS: Readonly<Record<QuoteCurrency, number>> = { USD: 2, EUR: 2, VND: 0 };

export interface DraftQuoteLineInputV1 {
  readonly sku: string;
  readonly quantity: number;
  readonly unitPrice: string;
}

/** Freight, insurance, duty and the like. */
export interface DraftQuoteChargeV1 {
  readonly label: string;
  readonly amount: string;
}

/** What the caller sends. `total` is checked against the lines and charges, never trusted. */
export interface DraftQuoteInputV1 {
  readonly schemaVersion: 1;
  readonly currency: QuoteCurrency;
  readonly lines: readonly DraftQuoteLineInputV1[];
  readonly charges?: readonly DraftQuoteChargeV1[];
  readonly total: string;
}

/** What is stored. */
export interface DraftQuoteV1 {
  readonly schemaVersion: 1;
  /** Assigned by the server: 1 for the first quote of an RFQ, +1 whenever its content changes. */
  readonly version: number;
  readonly currency: QuoteCurrency;
  readonly lines: readonly (DraftQuoteLineInputV1 & { readonly lineTotal: string })[];
  readonly charges: readonly DraftQuoteChargeV1[];
  readonly total: string;
}

/**
 * One SKU whose total quantity differs from the RFQ, listed in `mismatches` of the 422 reply with
 * error "items_mismatch". A quantity is 0 on the side that lacks the SKU.
 */
export interface QuoteLineMismatchV1 {
  readonly code: "MISSING_SKU" | "UNEXPECTED_SKU" | "QUANTITY_MISMATCH";
  readonly sku: string;
  readonly requestedQuantity: number;
  readonly quotedQuantity: number;
}
