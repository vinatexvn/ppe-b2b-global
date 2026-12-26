/**
 * Persistence of submitted RFQs, idempotent by submission key.
 *
 * - PostgreSQL (DATABASE_URL set): crm_rfqs and the rfq.created outbox event in one transaction.
 *   A database failure is reported to the caller; it never silently falls back to the file.
 * - JSONL file (no DATABASE_URL: local development and tests): one JSON object per line in
 *   data/rfq-submissions.jsonl (gitignored; the file holds buyer contact details).
 */
import { appendFile, mkdir, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { Pool } from "pg";
import { RFQ_CREATED, type RfqCreatedEvent } from "../../../contracts/rfq-created";
import type { OrderLine, SkuSummary } from "./pricing";
import type { RfqInput } from "./validate";

export interface RfqRecord {
  readonly schemaVersion: 1;
  readonly reference: string;
  readonly receivedAt: string;
  readonly input: RfqInput;
  readonly summary: {
    readonly pricingMode: "offline_quote";
    readonly lines: readonly OrderLine[];
    readonly skus: readonly SkuSummary[];
    readonly totalUnits: number;
  };
}

export interface AppendResult {
  /** The stored record: the earlier one when `duplicate` is true. */
  readonly record: RfqRecord;
  /** True when the key was already used; nothing was written. */
  readonly duplicate: boolean;
}

export interface RfqStore {
  append(record: RfqRecord, idempotencyKey: string): Promise<AppendResult>;
}

export function rfqCreatedEvent(record: RfqRecord, idempotencyKey: string): RfqCreatedEvent {
  return {
    event_type: RFQ_CREATED,
    idempotency_key: `${RFQ_CREATED}:${idempotencyKey}`,
    payload: { schemaVersion: 1, idempotencyKey, rfq: record },
  };
}

export const DEFAULT_LOG_PATH = path.join("data", "rfq-submissions.jsonl");

/**
 * RFQ_LOG_PATH overrides the location; relative paths resolve from the working directory.
 * On read-only serverless runtimes (VERCEL / AWS Lambda) without RFQ_LOG_PATH, falls back to os.tmpdir().
 */
export function logPathFromEnv(
  env: Readonly<Record<string, string | undefined>> = process.env,
  cwd = process.cwd(),
): string {
  const custom = env.RFQ_LOG_PATH?.trim();
  if (custom) return path.resolve(cwd, custom);
  if (env.VERCEL || env.VERCEL_ENV || env.AWS_LAMBDA_FUNCTION_NAME) {
    return path.join(tmpdir(), "rfq-submissions.jsonl");
  }
  return path.resolve(cwd, DEFAULT_LOG_PATH);
}

/** Records by idempotency key; lines written before keys existed, or damaged, are skipped. */
async function readJsonlIndex(filePath: string): Promise<Map<string, RfqRecord>> {
  const index = new Map<string, RfqRecord>();
  let content: string;
  try {
    content = await readFile(filePath, "utf8");
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return index;
    throw e;
  }
  for (const line of content.split("\n")) {
    try {
      const { idempotencyKey, event: _event, ...record } = JSON.parse(line);
      if (typeof idempotencyKey === "string") index.set(idempotencyKey, record as RfqRecord);
    } catch {
      // blank or truncated line
    }
  }
  return index;
}

/**
 * One line holds both the RFQ and its event marker, so they are written together or not at all.
 * Appends are queued, which makes keys unique within one process (not across processes).
 * New files are created readable by the owner only.
 */
export function createJsonlStore(filePath: string): RfqStore {
  let index: Map<string, RfqRecord> | undefined;
  let queue: Promise<unknown> = Promise.resolve();

  async function write(record: RfqRecord, idempotencyKey: string): Promise<AppendResult> {
    if (!index) {
      await mkdir(path.dirname(filePath), { recursive: true });
      index = await readJsonlIndex(filePath);
    }
    const existing = index.get(idempotencyKey);
    if (existing) return { record: existing, duplicate: true };
    const line = JSON.stringify({ ...record, idempotencyKey, event: RFQ_CREATED });
    await appendFile(filePath, `${line}\n`, { encoding: "utf8", mode: 0o600 });
    index.set(idempotencyKey, record);
    return { record, duplicate: false };
  }

  return {
    append(record, idempotencyKey) {
      const result = queue.then(() => write(record, idempotencyKey));
      queue = result.catch(() => undefined);
      return result;
    },
  };
}

/** Keeps records and events in memory; for tests. */
export function createMemoryStore(): RfqStore & {
  readonly records: RfqRecord[];
  readonly events: RfqCreatedEvent[];
} {
  const records: RfqRecord[] = [];
  const events: RfqCreatedEvent[] = [];
  return {
    records,
    events,
    async append(record, idempotencyKey) {
      const existing = events.findIndex((e) => e.payload.idempotencyKey === idempotencyKey);
      if (existing >= 0) return { record: records[existing] as RfqRecord, duplicate: true };
      records.push(record);
      events.push(rfqCreatedEvent(record, idempotencyKey));
      return { record, duplicate: false };
    },
  };
}

// ---------------------------------------------------------------- PostgreSQL

/** The part of pg's PoolClient the store uses. */
export interface PgClient {
  query(sql: string, params?: unknown[]): Promise<{ rows: Record<string, unknown>[] }>;
  /** Passing true discards the connection instead of returning it to the pool. */
  release(destroy?: boolean): void;
}

export interface PgPool {
  connect(): Promise<PgClient>;
}

const INSERT_RFQ = `INSERT INTO crm_rfqs
  (rfq_code, idempotency_key, company_name, contact_name, contact_email, country_code,
   incoterm, port_unlocode, require_co_cq, items, created_at, updated_at)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, $11, $11)
ON CONFLICT (idempotency_key) DO NOTHING
RETURNING id`;

const INSERT_EVENT = `INSERT INTO outbox_events (event_type, idempotency_key, payload)
VALUES ($1, $2, $3::jsonb)`;

const SELECT_EVENT = `SELECT payload FROM outbox_events WHERE idempotency_key = $1`;

export function createPostgresStore(pool: PgPool): RfqStore {
  return {
    async append(record, idempotencyKey) {
      const { input } = record;
      const event = rfqCreatedEvent(record, idempotencyKey);
      const client = await pool.connect();
      let broken = false;
      try {
        await client.query("BEGIN");
        // a concurrent insert of the same key makes this wait until that transaction ends
        const inserted = await client.query(INSERT_RFQ, [
          record.reference,
          idempotencyKey,
          input.companyName,
          input.contactName ?? "", // the column is NOT NULL, the form field is optional
          input.email,
          input.destinationCountry,
          input.shipping.incoterm,
          input.shipping.destinationPort ?? null,
          input.shipping.certificates.length > 0,
          JSON.stringify(record.summary.lines),
          record.receivedAt,
        ]);
        if (inserted.rows.length === 0) {
          const { rows } = await client.query(SELECT_EVENT, [event.idempotency_key]);
          const payload = rows[0]?.payload as RfqCreatedEvent["payload"] | undefined;
          if (!payload) throw new Error("RFQ exists but its rfq.created event is missing");
          await client.query("COMMIT");
          return { record: payload.rfq, duplicate: true };
        }
        await client.query(INSERT_EVENT, [
          event.event_type,
          event.idempotency_key,
          JSON.stringify(event.payload),
        ]);
        await client.query("COMMIT");
        return { record, duplicate: false };
      } catch (e) {
        await client.query("ROLLBACK").catch(() => {
          broken = true;
        });
        throw e;
      } finally {
        client.release(broken);
      }
    },
  };
}

/** PostgreSQL when DATABASE_URL is set, otherwise the JSONL file. */
export function storeFromEnv(
  env: Readonly<Record<string, string | undefined>> = process.env,
): RfqStore {
  const connectionString = env.DATABASE_URL?.trim();
  if (!connectionString) return createJsonlStore(logPathFromEnv(env));
  const pool = new Pool({
    connectionString,
    max: 5,
    connectionTimeoutMillis: 5000,
    query_timeout: 10_000,
  });
  // without a listener, an idle connection dropped by the server would crash the process
  pool.on("error", (e) => console.error("rfq: idle PostgreSQL connection failed", e.message));
  return createPostgresStore(pool);
}
