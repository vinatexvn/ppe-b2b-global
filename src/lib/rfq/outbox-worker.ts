/**
 * Periodic runner around `processOutboxBatch` for the CLI worker (`infra/scripts/run-outbox-worker.mjs`).
 *
 * Drains back-to-back batches while every claimed row in a full batch succeeds; sleeps
 * `pollIntervalMs` when the queue is quiet or a row needs a retry; stops cleanly on `AbortSignal`
 * after the in-flight batch finishes recording its outcome.
 */
import { setTimeout as delay } from "node:timers/promises";
import type { PgPool } from "./db";
import {
  MAX_BATCH_SIZE,
  outboxChannelsFromEnv,
  processOutboxBatch,
  type OutboxBatchResult,
  type OutboxChannel,
} from "./outbox";

export const DEFAULT_POLL_INTERVAL_MS = 5_000;
export const MIN_POLL_INTERVAL_MS = 250;
export const DEFAULT_BATCH_SIZE = 10;

export interface OutboxWorkerConfig {
  readonly databaseUrl: string;
  readonly channels: readonly OutboxChannel[];
  readonly pollIntervalMs: number;
  readonly batchSize: number;
}

function parsePositiveInt(raw: string | undefined, fallback: number, name: string): number {
  const trimmed = raw?.trim();
  if (!trimmed) return fallback;
  if (!/^\d+$/.test(trimmed)) throw new Error(`${name} must be a positive integer`);
  const parsed = Number(trimmed);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) {
    throw new Error(`${name} must be a positive integer`);
  }
  return parsed;
}

/**
 * Resolves PostgreSQL connection string for the worker:
 * 1. `OUTBOX_DATABASE_URL` when explicitly set
 * 2. `POSTGRES_HOST` + `POSTGRES_USER` + `POSTGRES_DB` (+ `POSTGRES_PASSWORD`, `POSTGRES_PORT`) inside Docker Compose
 * 3. `DATABASE_URL`
 */
export function outboxDatabaseUrlFromEnv(
  env: Readonly<Record<string, string | undefined>> = process.env,
): string {
  const explicit = env.OUTBOX_DATABASE_URL?.trim();
  if (explicit) return explicit;

  const host = env.POSTGRES_HOST?.trim();
  if (host) {
    const user = env.POSTGRES_USER?.trim();
    const db = env.POSTGRES_DB?.trim();
    if (!user || !db) {
      throw new Error("POSTGRES_HOST requires POSTGRES_USER and POSTGRES_DB");
    }
    const password = env.POSTGRES_PASSWORD ?? "";
    const port = parsePositiveInt(env.POSTGRES_PORT, 5432, "POSTGRES_PORT");
    const auth = password
      ? `${encodeURIComponent(user)}:${encodeURIComponent(password)}`
      : encodeURIComponent(user);
    return `postgresql://${auth}@${host}:${port}/${encodeURIComponent(db)}`;
  }

  const databaseUrl = env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    throw new Error("outbox worker requires DATABASE_URL (or OUTBOX_DATABASE_URL / POSTGRES_HOST)");
  }
  return databaseUrl;
}

export function outboxWorkerConfigFromEnv(
  env: Readonly<Record<string, string | undefined>> = process.env,
  deps: { readonly fetch?: typeof fetch } = {},
): OutboxWorkerConfig {
  const databaseUrl = outboxDatabaseUrlFromEnv(env);
  const channels = outboxChannelsFromEnv(env, deps);
  if (channels.length === 0) {
    throw new Error("outbox worker has no delivery channel configured");
  }
  const pollIntervalMs = Math.max(
    MIN_POLL_INTERVAL_MS,
    parsePositiveInt(env.OUTBOX_POLL_INTERVAL_MS, DEFAULT_POLL_INTERVAL_MS, "OUTBOX_POLL_INTERVAL_MS"),
  );
  const batchSize = Math.min(
    MAX_BATCH_SIZE,
    Math.max(1, parsePositiveInt(env.OUTBOX_BATCH_SIZE, DEFAULT_BATCH_SIZE, "OUTBOX_BATCH_SIZE")),
  );
  return { databaseUrl, channels, pollIntervalMs, batchSize };
}

function redactSecrets(e: unknown): string {
  const message = e instanceof Error ? e.message : String(e);
  return message
    .replace(/\/bot[^/\s]+/g, "/bot***")
    .replace(/(postgresql:\/\/[^:\s/]+:)[^@\s]+@/gi, "$1***@")
    .slice(0, 500);
}

async function defaultSleep(ms: number, signal?: AbortSignal): Promise<void> {
  if (signal?.aborted) return;
  try {
    await delay(ms, undefined, signal ? { signal } : undefined);
  } catch (e) {
    if ((e as { name?: string })?.name === "AbortError") return;
    throw e;
  }
}

export interface RunOutboxWorkerDeps {
  readonly pool: PgPool;
  readonly channels: readonly OutboxChannel[];
  readonly pollIntervalMs?: number;
  readonly batchSize?: number;
  readonly once?: boolean;
  readonly signal?: AbortSignal;
  readonly runBatch?: typeof processOutboxBatch;
  readonly sleep?: (ms: number, signal?: AbortSignal) => Promise<void>;
  readonly log?: (message: string, detail?: unknown) => void;
}

export async function runOutboxWorker(deps: RunOutboxWorkerDeps): Promise<OutboxBatchResult> {
  const { pool, channels, signal } = deps;
  if (channels.length === 0) {
    throw new Error("outbox worker has no delivery channel configured");
  }
  const pollIntervalMs = Math.max(
    MIN_POLL_INTERVAL_MS,
    deps.pollIntervalMs ?? DEFAULT_POLL_INTERVAL_MS,
  );
  const batchSize = Math.min(Math.max(1, deps.batchSize ?? DEFAULT_BATCH_SIZE), MAX_BATCH_SIZE);
  const runBatch = deps.runBatch ?? processOutboxBatch;
  const sleep = deps.sleep ?? defaultSleep;
  const log = deps.log ?? ((m, d) => (d === undefined ? console.info(m) : console.info(m, d)));

  let totals: OutboxBatchResult = { claimed: 0, dispatched: 0, retrying: 0, failed: 0 };

  while (!signal?.aborted) {
    let result: OutboxBatchResult | undefined;
    try {
      result = await runBatch({ pool, channels, batchSize, log });
      totals = {
        claimed: totals.claimed + result.claimed,
        dispatched: totals.dispatched + result.dispatched,
        retrying: totals.retrying + result.retrying,
        failed: totals.failed + result.failed,
      };
      if (result.claimed > 0 || result.failed > 0) {
        log("outbox: batch processed", result);
      }
    } catch (e) {
      if (deps.once) throw e;
      log("outbox: batch cycle failed", redactSecrets(e));
    }

    if (deps.once || signal?.aborted) break;

    const drainedFullBatch =
      result !== undefined &&
      result.claimed >= batchSize &&
      result.dispatched === result.claimed &&
      result.retrying === 0;
    if (!drainedFullBatch) {
      await sleep(pollIntervalMs, signal);
    }
  }

  return totals;
}
