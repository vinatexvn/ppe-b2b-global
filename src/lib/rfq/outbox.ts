/**
 * Outbox worker: delivers pending `rfq.created` events and records the outcome.
 *
 * A batch is claimed by one short statement (FOR UPDATE SKIP LOCKED), which counts the attempt and
 * reserves the rows for LEASE_SECONDS; no lock or connection is held while calling the network.
 * If the worker dies, the rows become due again when the reservation ends.
 *
 * Delivery is at least once: a crash between sending and recording repeats the send. Channels
 * that already succeeded are remembered, so a retry only goes to the ones that failed.
 */
import {
  RFQ_CREATED,
  type RfqCreatedEvent,
  type RfqCreatedPayloadV1,
} from "../../../contracts/rfq-created";
import { withTransaction, type PgPool } from "./db";
import { configuredNotifiers, createWebhookSender, isPreviewEnv } from "./notify";

export const MAX_ATTEMPTS = 5;
export const MAX_BATCH_SIZE = 20;
/** Longer than a full batch can take, with every channel timing out. */
const LEASE_SECONDS = 600;

/** Wait after the nth failed attempt: 1, 4, 16, then 64 minutes. */
export function retryDelaySeconds(attempt: number): number {
  return 60 * 4 ** (attempt - 1);
}

export interface OutboxChannel {
  /** Stored in outbox_events.delivered_channels; renaming one makes pending retries resend. */
  readonly channel: string;
  deliver(event: RfqCreatedEvent): Promise<void>;
}

export interface OutboxBatchResult {
  readonly claimed: number;
  readonly dispatched: number;
  /** Will be tried again later. */
  readonly retrying: number;
  /** Gave up after MAX_ATTEMPTS. */
  readonly failed: number;
}

// a worker that died during the last attempt leaves a row that would never be claimed again
const FAIL_EXHAUSTED = `UPDATE outbox_events
SET status = 'failed', last_error = COALESCE(last_error, 'worker stopped during the last attempt')
WHERE status = 'pending' AND event_type = $1 AND attempts >= $2 AND next_attempt_at <= now()
RETURNING id`;

const CLAIM = `WITH due AS MATERIALIZED (
  SELECT id FROM outbox_events
  WHERE status = 'pending' AND event_type = $1 AND attempts < $2 AND next_attempt_at <= now()
  ORDER BY created_at
  LIMIT $3
  FOR UPDATE SKIP LOCKED
)
UPDATE outbox_events o
SET attempts = o.attempts + 1, next_attempt_at = now() + make_interval(secs => $4)
FROM due WHERE o.id = due.id
RETURNING o.id, o.idempotency_key, o.payload, o.attempts, o.delivered_channels`;

// matching attempts keeps a worker whose reservation ran out from overwriting its successor
const FINISH = `UPDATE outbox_events
SET status = $3::text, delivered_channels = $4::text[], last_error = $5,
    next_attempt_at = now() + make_interval(secs => $6),
    dispatched_at = CASE WHEN $3::text = 'dispatched' THEN now() END
WHERE id = $1 AND attempts = $2 AND status = 'pending'`;

interface ClaimedRow {
  readonly id: string;
  readonly idempotency_key: string;
  readonly payload: RfqCreatedPayloadV1;
  readonly attempts: number;
  readonly delivered_channels: readonly string[];
}

/** Bot tokens are part of the Telegram and Zalo URLs, which some fetch errors quote. */
function errorText(e: unknown): string {
  const message = e instanceof Error ? e.message : String(e);
  return message.replace(/\/bot[^/\s]+/g, "/bot***").slice(0, 500);
}

async function deliverRow(row: ClaimedRow, channels: readonly OutboxChannel[]) {
  const delivered = [...row.delivered_channels];
  const errors: string[] = [];
  if (row.payload?.schemaVersion !== 1 || !row.payload.rfq?.reference) {
    return { delivered, errors: ["unsupported rfq.created payload"] };
  }
  const event: RfqCreatedEvent = {
    event_type: RFQ_CREATED,
    idempotency_key: row.idempotency_key,
    payload: row.payload,
  };
  await Promise.all(
    channels
      .filter((c) => !row.delivered_channels.includes(c.channel))
      .map(async (c) => {
        try {
          await c.deliver(event);
          delivered.push(c.channel);
        } catch (e) {
          errors.push(`${c.channel}: ${errorText(e)}`);
        }
      }),
  );
  return { delivered, errors };
}

export async function processOutboxBatch(deps: {
  readonly pool: PgPool;
  readonly channels: readonly OutboxChannel[];
  readonly batchSize?: number;
  readonly log?: (message: string, detail?: unknown) => void;
}): Promise<OutboxBatchResult> {
  const { pool, channels } = deps;
  const log = deps.log ?? ((m, d) => console.error(m, d));
  // otherwise events would be marked dispatched without reaching anyone
  if (channels.length === 0) throw new Error("outbox worker has no delivery channel configured");
  const batchSize = Math.min(Math.max(1, deps.batchSize ?? 10), MAX_BATCH_SIZE);

  const { rows, exhausted } = await withTransaction(pool, async (client) => {
    const gaveUp = await client.query(FAIL_EXHAUSTED, [RFQ_CREATED, MAX_ATTEMPTS]);
    const claimed = await client.query(CLAIM, [
      RFQ_CREATED,
      MAX_ATTEMPTS,
      batchSize,
      LEASE_SECONDS,
    ]);
    return { rows: claimed.rows as unknown as ClaimedRow[], exhausted: gaveUp.rows.length };
  });

  let dispatched = 0;
  let retrying = 0;
  let failed = exhausted;
  for (const row of rows) {
    const { delivered, errors } = await deliverRow(row, channels);
    const status =
      errors.length === 0 ? "dispatched" : row.attempts >= MAX_ATTEMPTS ? "failed" : "pending";
    const lastError = errors.length > 0 ? errors.join("; ") : null;
    if (lastError) log(`outbox: ${row.idempotency_key} attempt ${row.attempts} failed`, lastError);
    try {
      await withTransaction(pool, (client) =>
        client.query(FINISH, [
          row.id,
          row.attempts,
          status,
          delivered,
          lastError,
          status === "pending" ? retryDelaySeconds(row.attempts) : 0,
        ]),
      );
    } catch (e) {
      // the row stays reserved and is retried later; the rest of the batch must still go out
      log(`outbox: could not record the outcome of ${row.idempotency_key}`, e);
      retrying++;
      continue;
    }
    if (status === "dispatched") dispatched++;
    else if (status === "failed") failed++;
    else retrying++;
  }
  return { claimed: rows.length, dispatched, retrying, failed };
}

/**
 * OUTBOX_N8N_WEBHOOK_URL set: only n8n, which then sends Telegram, email and Zalo itself.
 * Otherwise every configured RFQ_* channel, Telegram with the approve/reject buttons.
 * Empty in a preview environment.
 */
export function outboxChannelsFromEnv(
  env: Readonly<Record<string, string | undefined>> = process.env,
  deps: { readonly fetch?: typeof fetch } = {},
): OutboxChannel[] {
  if (isPreviewEnv(env)) return [];
  const n8nUrl = env.OUTBOX_N8N_WEBHOOK_URL?.trim();
  if (n8nUrl) {
    const secret = env.INTERNAL_API_SECRET?.trim();
    if (!secret) throw new Error("OUTBOX_N8N_WEBHOOK_URL needs INTERNAL_API_SECRET");
    return [{ channel: "n8n", deliver: createWebhookSender({ url: n8nUrl, secret, ...deps }) }];
  }
  return configuredNotifiers(env, { ...deps, approvalButtons: true }).map((n) => ({
    channel: n.channel,
    deliver: (event) => n.notify({ type: "rfq.submitted", record: event.payload.rfq }),
  }));
}
