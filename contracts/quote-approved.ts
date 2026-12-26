/**
 * Data contract of the `quote.approved` event (outbox_events, infra/migrations/001_init_core.sql).
 * Written in the same transaction that approves the RFQ and creates its draft order.
 * Self-contained: do not import from src/. A breaking change needs a new schemaVersion.
 */

export const QUOTE_APPROVED = "quote.approved" as const;

export interface QuoteApprovedPayloadV1 {
  readonly schemaVersion: 1;
  /** Equal to crm_rfqs.rfq_code, e.g. RFQ-20261223-0A1B2C3D. */
  readonly rfqCode: string;
  /**
   * Equal to erp_orders.order_code, e.g. SO-20261223-0A1B2C3D.
   * The approved prices are not repeated here: read erp_orders.snapshot_quote.
   */
  readonly orderCode: string;
  /** Equal to snapshot_quote.version: the version the approver was shown. */
  readonly quoteVersion: number;
  /** Equal to erp_orders.approved_by, e.g. telegram:123456789. */
  readonly approvedBy: string;
  readonly approvedChannel: "telegram" | "erp";
  /** ISO 8601, UTC. */
  readonly approvedAt: string;
}

/** The columns a producer writes; the database fills in the rest. */
export interface QuoteApprovedEvent {
  readonly event_type: typeof QUOTE_APPROVED;
  /** `quote.approved:<rfqCode>`: an RFQ is approved at most once. */
  readonly idempotency_key: string;
  readonly payload: QuoteApprovedPayloadV1;
}
