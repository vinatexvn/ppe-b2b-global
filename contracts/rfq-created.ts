/**
 * Data contract of the `rfq.created` event (outbox_events, infra/migrations/001_init_core.sql).
 * Consumers: FastAPI, n8n, Telegram bot. Self-contained: do not import from src/.
 * A breaking change needs a new schemaVersion.
 */

export const RFQ_CREATED = "rfq.created" as const;

export interface RfqCreatedLineV1 {
  readonly sku: string;
  readonly quantity: number;
  readonly size?: string;
  readonly color?: string;
}

export interface RfqCreatedPayloadV1 {
  readonly schemaVersion: 1;
  /** Key of the submission, equal to crm_rfqs.idempotency_key. */
  readonly idempotencyKey: string;
  readonly rfq: {
    readonly schemaVersion: 1;
    /** Equal to crm_rfqs.rfq_code, e.g. RFQ-20261223-0A1B2C3D. */
    readonly reference: string;
    /** ISO 8601, UTC. */
    readonly receivedAt: string;
    readonly input: {
      readonly companyName: string;
      readonly contactName?: string;
      readonly email: string;
      /** ISO 3166-1 alpha-2, upper case. */
      readonly destinationCountry: string;
      readonly shipping: {
        readonly incoterm: "FOB" | "CIF" | "DDP";
        /** UN/LOCODE. */
        readonly portOfLoading: "VNCLI";
        /** UN/LOCODE. */
        readonly destinationPort?: string;
        readonly certificates: readonly ("CO" | "CQ")[];
      };
      readonly lines: readonly RfqCreatedLineV1[];
      readonly notes?: string;
    };
    /** Quantities only: prices are quoted offline and never appear here. */
    readonly summary: {
      readonly pricingMode: "offline_quote";
      readonly lines: readonly RfqCreatedLineV1[];
      readonly skus: readonly {
        readonly sku: string;
        readonly totalQuantity: number;
        readonly moq: number;
      }[];
      readonly totalUnits: number;
    };
  };
}

/** The columns a producer writes; the database fills in id, status, attempts and created_at. */
export interface RfqCreatedEvent {
  readonly event_type: typeof RFQ_CREATED;
  /** `rfq.created:<submission key>`; the prefix keeps keys of other event types from colliding. */
  readonly idempotency_key: string;
  readonly payload: RfqCreatedPayloadV1;
}
