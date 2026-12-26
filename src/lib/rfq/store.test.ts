import { mkdtemp, readFile, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  createJsonlStore,
  createPostgresStore,
  logPathFromEnv,
  storeFromEnv,
  type RfqRecord,
} from "./store";

const record = (reference: string): RfqRecord => ({
  schemaVersion: 1,
  reference,
  receivedAt: "2026-12-23T08:00:00.000Z",
  input: {
    companyName: "ISC Depot LLC",
    email: "buyer@example.com",
    destinationCountry: "OM",
    shipping: { incoterm: "FOB", portOfLoading: "VNCLI", certificates: [] },
    lines: [{ sku: "WX-AP-RF002", quantity: 300, size: "Universal (One Size)", color: "Hi-Vis Lime" }],
  },
  summary: { pricingMode: "offline_quote", lines: [], skus: [], totalUnits: 300 },
});

const dirs: string[] = [];
const tempDir = async () => {
  const d = await mkdtemp(path.join(tmpdir(), "rfq-store-"));
  dirs.push(d);
  return d;
};
afterEach(async () => {
  await Promise.all(dirs.splice(0).map((d) => rm(d, { recursive: true, force: true })));
});

describe("createJsonlStore", () => {
  it("creates the folder and appends one JSON object per line, owner-only", async () => {
    const file = path.join(await tempDir(), "nested", "rfq-submissions.jsonl");
    const store = createJsonlStore(file);
    await Promise.all(
      Array.from({ length: 20 }, (_, i) =>
        store.append(record(`RFQ-20261223-${String(i).padStart(8, "0")}`), `key-${i}`),
      ),
    );
    const lines = (await readFile(file, "utf8")).split("\n");
    expect(lines.pop()).toBe("");
    expect(lines).toHaveLength(20);
    expect(new Set(lines.map((l) => (JSON.parse(l) as RfqRecord).reference)).size).toBe(20);
    if (process.platform !== "win32") expect((await stat(file)).mode & 0o777).toBe(0o600);
  });

  it("stores a key once, also when concurrent and after a restart", async () => {
    const file = path.join(await tempDir(), "log.jsonl");
    const store = createJsonlStore(file);
    const results = await Promise.all([
      store.append(record("RFQ-1"), "same-key"),
      store.append(record("RFQ-2"), "same-key"),
    ]);
    expect(results.map((r) => r.duplicate)).toEqual([false, true]);
    expect(await createJsonlStore(file).append(record("RFQ-3"), "same-key")).toEqual({
      record: record("RFQ-1"),
      duplicate: true,
    });
    const lines = (await readFile(file, "utf8")).trim().split("\n");
    expect(lines).toHaveLength(1);
    expect(JSON.parse(lines[0] ?? "")).toMatchObject({
      idempotencyKey: "same-key",
      event: "rfq.created",
    });
  });
});

/** Scripted pg client: answers each statement by its first word, or fails on it. */
function fakePool(answers: Record<string, Record<string, unknown>[] | Error> = {}) {
  const calls: { sql: string; params?: unknown[] }[] = [];
  const released: (boolean | undefined)[] = [];
  const pool = {
    connect: async () => ({
      async query(sql: string, params?: unknown[]) {
        calls.push({ sql, params });
        const key = Object.keys(answers).find((k) => sql.startsWith(k));
        const answer = key === undefined ? [] : answers[key];
        if (answer instanceof Error) throw answer;
        return { rows: answer ?? [] };
      },
      release: (destroy?: boolean) => void released.push(destroy),
    }),
  };
  const statements = () => calls.map((c) => c.sql.split(/\s+/).slice(0, 3).join(" "));
  return { pool, calls, released, statements };
}

describe("createPostgresStore", () => {
  it("writes the RFQ and its rfq.created event in one transaction", async () => {
    const db = fakePool({ "INSERT INTO crm_rfqs": [{ id: "1" }] });
    const result = await createPostgresStore(db.pool).append(record("RFQ-1"), "key-1");
    expect(result).toEqual({ record: record("RFQ-1"), duplicate: false });
    expect(db.statements()).toEqual([
      "BEGIN",
      "INSERT INTO crm_rfqs",
      "INSERT INTO outbox_events",
      "COMMIT",
    ]);
    expect(db.calls[1]?.params?.slice(0, 2)).toEqual(["RFQ-1", "key-1"]);
    const [type, key, payload] = db.calls[2]?.params ?? [];
    expect([type, key]).toEqual(["rfq.created", "rfq.created:key-1"]);
    expect(JSON.parse(payload as string)).toEqual({
      schemaVersion: 1,
      idempotencyKey: "key-1",
      rfq: record("RFQ-1"),
    });
    expect(db.released).toEqual([false]);
  });

  it("returns the first record for a repeated key without writing an event", async () => {
    const db = fakePool({ SELECT: [{ payload: { rfq: record("RFQ-1") } }] });
    const result = await createPostgresStore(db.pool).append(record("RFQ-2"), "key-1");
    expect(result).toEqual({ record: record("RFQ-1"), duplicate: true });
    expect(db.statements()).not.toContain("INSERT INTO outbox_events");
  });

  it("rolls back and rethrows when the event cannot be written", async () => {
    const db = fakePool({
      "INSERT INTO crm_rfqs": [{ id: "1" }],
      "INSERT INTO outbox_events": new Error("outbox down"),
    });
    await expect(createPostgresStore(db.pool).append(record("RFQ-1"), "key-1")).rejects.toThrow(
      "outbox down",
    );
    expect(db.statements().at(-1)).toBe("ROLLBACK");
    expect(db.statements()).not.toContain("COMMIT");
    expect(db.released).toEqual([false]);
  });

  it("discards the connection when the rollback fails too", async () => {
    const db = fakePool({ INSERT: new Error("lost"), ROLLBACK: new Error("lost") });
    await expect(createPostgresStore(db.pool).append(record("RFQ-1"), "key-1")).rejects.toThrow();
    expect(db.released).toEqual([true]);
  });
});

describe("storeFromEnv", () => {
  it("uses the JSONL file without DATABASE_URL", async () => {
    const file = path.join(await tempDir(), "log.jsonl");
    await storeFromEnv({ DATABASE_URL: " ", RFQ_LOG_PATH: file }).append(record("RFQ-1"), "key-1");
    expect(await readFile(file, "utf8")).toContain("RFQ-1");
  });

  it("does not fall back to the file when the configured database is unreachable", async () => {
    const file = path.join(await tempDir(), "log.jsonl");
    const store = storeFromEnv({
      DATABASE_URL: "postgresql://u:p@127.0.0.1:1/none",
      RFQ_LOG_PATH: file,
    });
    await expect(store.append(record("RFQ-1"), "key-1")).rejects.toThrow();
    await expect(stat(file)).rejects.toThrow();
  });
});

describe("logPathFromEnv", () => {
  it("defaults to data/rfq-submissions.jsonl under the working directory", () => {
    expect(logPathFromEnv({}, "/srv/app")).toBe(
      path.resolve("/srv/app/data/rfq-submissions.jsonl"),
    );
    expect(logPathFromEnv({ RFQ_LOG_PATH: "  " }, "/srv/app")).toBe(
      path.resolve("/srv/app/data/rfq-submissions.jsonl"),
    );
    expect(logPathFromEnv({ RFQ_LOG_PATH: "/var/log/rfq.jsonl" }, "/srv/app")).toBe(
      path.resolve("/var/log/rfq.jsonl"),
    );
    expect(logPathFromEnv({ VERCEL: "1" }, "/var/task")).toBe(
      path.join(tmpdir(), "rfq-submissions.jsonl"),
    );
  });
});
