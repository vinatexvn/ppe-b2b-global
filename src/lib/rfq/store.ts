/**
 * Persistence of submitted RFQs. The default store appends one JSON object per line
 * to data/rfq-submissions.jsonl (gitignored; the file holds buyer contact details).
 */
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { PricedLine, SkuSummary } from "./pricing";
import type { RfqInput } from "./validate";

export interface RfqRecord {
  readonly schemaVersion: 1;
  readonly reference: string;
  readonly receivedAt: string;
  readonly input: RfqInput;
  readonly quote: {
    readonly currency: "USD";
    readonly lines: readonly PricedLine[];
    readonly skus: readonly SkuSummary[];
    readonly indicativeTotalCents: number;
  };
}

export interface RfqStore {
  append(record: RfqRecord): Promise<void>;
}

export const DEFAULT_LOG_PATH = path.join("data", "rfq-submissions.jsonl");

/** RFQ_LOG_PATH overrides the location; relative paths resolve from the working directory. */
export function logPathFromEnv(env: Readonly<Record<string, string | undefined>> = process.env, cwd = process.cwd()): string {
  return path.resolve(cwd, env.RFQ_LOG_PATH?.trim() || DEFAULT_LOG_PATH);
}

/**
 * One appendFile call per record (O_APPEND), so concurrent writes from one process never
 * interleave inside a line. New files are created readable by the owner only.
 */
export function createJsonlStore(filePath: string): RfqStore {
  let dirReady: Promise<unknown> | undefined;
  return {
    async append(record) {
      dirReady ??= mkdir(path.dirname(filePath), { recursive: true }).catch((e: unknown) => {
        dirReady = undefined; // retry on the next submission
        throw e;
      });
      await dirReady;
      await appendFile(filePath, `${JSON.stringify(record)}\n`, { encoding: "utf8", mode: 0o600 });
    },
  };
}

/** Keeps records in memory; for tests. */
export function createMemoryStore(): RfqStore & { readonly records: RfqRecord[] } {
  const records: RfqRecord[] = [];
  return {
    records,
    async append(record) {
      records.push(record);
    },
  };
}
