import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

const scheduled: (() => unknown)[] = [];
vi.mock("next/server", () => ({ after: (task: () => unknown) => scheduled.push(task) }));

let dir = "";
beforeAll(async () => {
  dir = await mkdtemp(path.join(tmpdir(), "rfq-route-"));
  vi.stubEnv("DATABASE_URL", "");
  vi.stubEnv("RFQ_LOG_PATH", path.join(dir, "log.jsonl"));
  vi.stubEnv("RFQ_WEBHOOK_URL", "");
});
afterAll(async () => {
  vi.unstubAllEnvs();
  await rm(dir, { recursive: true, force: true });
});

describe("POST /api/rfq wiring", () => {
  it("writes the submission to the JSONL log named by RFQ_LOG_PATH", async () => {
    const { POST } = await import("./route");
    const res = await POST(
      new Request("http://localhost/api/rfq", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          companyName: "ISC Depot LLC",
          email: "buyer@example.com",
          destinationCountry: "OM",
          incoterm: "FOB",
          lines: [{ sku: "WX-AP-RF002", quantity: 500, color: "Hi-Vis Lime" }],
        }),
      }),
    );
    expect(res.status).toBe(201);
    const { reference } = await res.json();
    const lines = (await readFile(path.join(dir, "log.jsonl"), "utf8")).trim().split("\n");
    expect(lines).toHaveLength(1);
    expect(JSON.parse(lines[0] ?? "{}")).toMatchObject({ schemaVersion: 1, reference, input: { shipping: { incoterm: "FOB" } } });
    expect(scheduled).toHaveLength(0); // no notifier configured
  });
});
