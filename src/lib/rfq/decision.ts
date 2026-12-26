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
  /** The version shown next to the pressed button; absent on the new-RFQ message. */
  readonly quoteVersion?: number;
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
  /** The button belongs to another version than the stored one, or an approval names none. */
  | "stale_quote"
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

export function quoteApprovedEvent(
  d: Pick<Decision, "rfqCode" | "userId" | "at">,
  quoteVersion: number,
): QuoteApprovedEvent {
  return {
    event_type: QUOTE_APPROVED,
    idempotency_key: `${QUOTE_APPROVED}:${d.rfqCode}`,
    payload: {
      schemaVersion: 1,
      rfqCode: d.rfqCode,
      orderCode: orderCodeFor(d.rfqCode),
      quoteVersion,
      approvedBy: `telegram:${d.userId}`,
      approvedChannel: "telegram",
      approvedAt: d.at.toISOString(),
    },
  };
}

/** Version of a stored draft_quote; undefined when there is none that follows the contract. */
export function storedQuoteVersion(draft: unknown): number | undefined {
  if (typeof draft !== "object" || draft === null) return undefined;
  const { schemaVersion, version } = draft as Record<string, unknown>;
  return schemaVersion === 1 && Number.isSafeInteger(version) && (version as number) >= 1
    ? (version as number)
    : undefined;
}

/** The caller must have checked the user and chat whitelists. */
export function decideRfq(pool: PgPool, d: Decision): Promise<DecisionOutcome> {
  return withTransaction(pool, async (client): Promise<DecisionOutcome> => {
    // part of the transaction: if anything below fails, Telegram's redelivery is processed again
    const fresh = await client.query(INSERT_UPDATE, [
      d.updateId,
      d.userId,
      d.chatId,
      [d.action, d.rfqCode, ...(d.quoteVersion === undefined ? [] : [d.quoteVersion])].join(":"),
    ]);
    if (fresh.rows.length === 0) return "duplicate_update";

    // two people pressing at once: the second waits here, then sees the first one's status
    const rfq = (await client.query(LOCK_RFQ, [d.rfqCode])).rows[0];
    if (!rfq) return "not_found";
    if (rfq.status === "approved") return "already_approved";
    if (rfq.status === "rejected") return "already_rejected";

    const current = rfq.status === "quoted_draft" ? storedQuoteVersion(rfq.draft_quote) : undefined;
    if (d.action === "reject") {
      // without a version the whole RFQ is turned down, not one quote
      if (d.quoteVersion !== undefined && d.quoteVersion !== current) return "stale_quote";
      await client.query(SET_STATUS, [rfq.id, "rejected", d.at]);
      return "rejected";
    }
    if (current === undefined) return "not_quoted";
    // the row is locked, so the version checked here is the one copied into the order
    if (d.quoteVersion !== current) return "stale_quote";

    const event = quoteApprovedEvent(d, current);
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
