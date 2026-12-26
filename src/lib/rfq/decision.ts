/** Approves or rejects a quoted RFQ from a Telegram button, in one transaction. */
import { QUOTE_APPROVED, type QuoteApprovedEvent } from "../../../contracts/quote-approved";
import { withTransaction, type PgPool } from "./db";

export type DecisionAction = "approve" | "reject";

export interface Decision {
  readonly updateId: number;
  readonly userId: number;
  readonly chatId: number;
  readonly action: DecisionAction;
  readonly rfqCode: string;
  readonly at: Date;
}

export type DecisionOutcome =
  | "approved"
  | "rejected"
  /** This update_id was processed before; nothing was changed. */
  | "duplicate_update"
  | "not_found"
  /** Approval needs status 'quoted_draft' and a draft_quote. */
  | "not_quoted"
  | "already_approved"
  | "already_rejected";

const INSERT_UPDATE = `INSERT INTO telegram_updates (update_id, telegram_user_id, chat_id, action)
VALUES ($1, $2, $3, $4)
ON CONFLICT (update_id) DO NOTHING
RETURNING update_id`;

const LOCK_RFQ = `SELECT id, status, draft_quote FROM crm_rfqs WHERE rfq_code = $1 FOR UPDATE`;

const SET_STATUS = `UPDATE crm_rfqs SET status = $2, updated_at = $3 WHERE id = $1`;

// copied inside the database, so prices never pass through JavaScript numbers
const INSERT_ORDER = `INSERT INTO erp_orders
  (order_code, rfq_id, approved_by, approved_channel, snapshot_quote, status, created_at)
SELECT $2, id, $3, 'telegram', draft_quote, 'draft_order', $4 FROM crm_rfqs WHERE id = $1`;

const INSERT_EVENT = `INSERT INTO outbox_events (event_type, idempotency_key, payload)
VALUES ($1, $2, $3::jsonb)`;

/** One order per RFQ, so its code follows from the RFQ's. */
export function orderCodeFor(rfqCode: string): string {
  return rfqCode.replace(/^RFQ-/, "SO-");
}

export function quoteApprovedEvent(d: Pick<Decision, "rfqCode" | "userId" | "at">): QuoteApprovedEvent {
  return {
    event_type: QUOTE_APPROVED,
    idempotency_key: `${QUOTE_APPROVED}:${d.rfqCode}`,
    payload: {
      schemaVersion: 1,
      rfqCode: d.rfqCode,
      orderCode: orderCodeFor(d.rfqCode),
      approvedBy: `telegram:${d.userId}`,
      approvedChannel: "telegram",
      approvedAt: d.at.toISOString(),
    },
  };
}

function hasQuote(draft: unknown): boolean {
  return (
    typeof draft === "object" &&
    draft !== null &&
    !Array.isArray(draft) &&
    Object.keys(draft).length > 0
  );
}

/** The caller must have checked the user and chat whitelists. */
export function decideRfq(pool: PgPool, d: Decision): Promise<DecisionOutcome> {
  return withTransaction(pool, async (client): Promise<DecisionOutcome> => {
    // part of the transaction: if anything below fails, Telegram's redelivery is processed again
    const fresh = await client.query(INSERT_UPDATE, [
      d.updateId,
      d.userId,
      d.chatId,
      `${d.action}:${d.rfqCode}`,
    ]);
    if (fresh.rows.length === 0) return "duplicate_update";

    // two people pressing at once: the second waits here, then sees the first one's status
    const rfq = (await client.query(LOCK_RFQ, [d.rfqCode])).rows[0];
    if (!rfq) return "not_found";
    if (rfq.status === "approved") return "already_approved";
    if (rfq.status === "rejected") return "already_rejected";

    if (d.action === "reject") {
      await client.query(SET_STATUS, [rfq.id, "rejected", d.at]);
      return "rejected";
    }
    if (rfq.status !== "quoted_draft" || !hasQuote(rfq.draft_quote)) return "not_quoted";

    const event = quoteApprovedEvent(d);
    await client.query(SET_STATUS, [rfq.id, "approved", d.at]);
    await client.query(INSERT_ORDER, [
      rfq.id,
      event.payload.orderCode,
      event.payload.approvedBy,
      d.at,
    ]);
    await client.query(INSERT_EVENT, [
      event.event_type,
      event.idempotency_key,
      JSON.stringify(event.payload),
    ]);
    return "approved";
  });
}
