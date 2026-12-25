/**
 * Persistence store for B2B GEO inquiries and swatch/dossier requests.
 * Appends one JSON record per line to data/b2b-leads.jsonl (gitignored under data/).
 */
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { B2bLeadInput } from "./validate";

export interface B2bLeadRecord {
  readonly schemaVersion: 1;
  readonly reference: string;
  readonly receivedAt: string;
  readonly routingDesk: string;
  readonly input: B2bLeadInput;
}

export interface B2bLeadStore {
  append(record: B2bLeadRecord): Promise<void>;
}

export const DEFAULT_LEAD_LOG_PATH = path.join("data", "b2b-leads.jsonl");

export function leadLogPathFromEnv(
  env: Readonly<Record<string, string | undefined>> = process.env,
  cwd = process.cwd(),
): string {
  return path.resolve(cwd, env.B2B_LEAD_LOG_PATH?.trim() || DEFAULT_LEAD_LOG_PATH);
}

export function createLeadJsonlStore(filePath: string): B2bLeadStore {
  let dirReady: Promise<unknown> | undefined;
  return {
    async append(record) {
      dirReady ??= mkdir(path.dirname(filePath), { recursive: true }).catch((e: unknown) => {
        dirReady = undefined;
        throw e;
      });
      await dirReady;
      await appendFile(filePath, `${JSON.stringify(record)}\n`, {
        encoding: "utf8",
        mode: 0o600,
      });
    },
  };
}

export function createLeadMemoryStore(): B2bLeadStore & { readonly records: B2bLeadRecord[] } {
  const records: B2bLeadRecord[] = [];
  return {
    records,
    async append(record) {
      records.push(record);
    },
  };
}
