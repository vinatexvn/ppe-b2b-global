/**
 * Data contract of the `quote.drafted` event (outbox_events, infra/migrations/001_init_core.sql).
 * Written in the same transaction that stores crm_rfqs.draft_quote.
 * Self-contained: do not import from src/. A breaking change needs a new schemaVersion.
 *
 * A consumer that shows approval buttons must use this callback_data, so that a decision applies
 * only to the version its message shows:
 *   approve:<rfqCode>:<quote.version>   reject:<rfqCode>:<quote.version>
 */
import type { DraftQuoteV1 } from "./draft-quote";

export const QUOTE_DRAFTED = "quote.drafted" as const;

export interface QuoteDraftedPayloadV1 {
  readonly schemaVersion: 1;
  /** Equal to crm_rfqs.rfq_code, e.g. RFQ-20261223-0A1B2C3D. */
  readonly rfqCode: string;
  readonly companyName: string;
  /** ISO 3166-1 alpha-2, upper case. */
  readonly destinationCountry: string;
  readonly incoterm: "FOB" | "CIF" | "DDP";
  /** The quote as stored at this version; a later version has its own event. */
  readonly quote: DraftQuoteV1;
  /** ISO 8601, UTC. */
  readonly draftedAt: string;
}

/** The columns a producer writes; the database fills in the rest. */
export interface QuoteDraftedEvent {
  readonly event_type: typeof QUOTE_DRAFTED;
  /** `quote.drafted:<rfqCode>:<quote.version>` */
  readonly idempotency_key: string;
  readonly payload: QuoteDraftedPayloadV1;
}
