import { mkdtemp, readFile, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { createJsonlStore, logPathFromEnv, type RfqRecord } from "./store";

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
        store.append(record(`RFQ-20261223-${String(i).padStart(8, "0")}`)),
      ),
    );
    const lines = (await readFile(file, "utf8")).split("\n");
    expect(lines.pop()).toBe("");
    expect(lines).toHaveLength(20);
    expect(new Set(lines.map((l) => (JSON.parse(l) as RfqRecord).reference)).size).toBe(20);
    if (process.platform !== "win32") expect((await stat(file)).mode & 0o777).toBe(0o600);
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
