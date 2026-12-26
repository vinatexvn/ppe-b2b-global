import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const scheduled: (() => unknown)[] = [];
vi.mock("next/server", () => ({ after: (task: () => unknown) => scheduled.push(task) }));

const payload = JSON.stringify({
  companyName: "ISC Depot LLC",
  email: "buyer@example.com",
  destinationCountry: "OM",
  incoterm: "FOB",
  lines: [{ sku: "WX-AP-RF002", quantity: 500, color: "Hi-Vis Lime" }],
});

let dir = "";
beforeAll(async () => {
  dir = await mkdtemp(path.join(tmpdir(), "rfq-route-"));
});
beforeEach(() => {
  scheduled.length = 0;
  vi.resetModules();
  vi.doUnmock("pg");
  vi.unstubAllEnvs();
  vi.stubEnv("DATABASE_URL", "");
  vi.stubEnv("RFQ_LOG_PATH", path.join(dir, "log.jsonl"));
  vi.stubEnv("RFQ_NOTIFY_MODE", "direct");
  vi.stubEnv("RFQ_WEBHOOK_URL", "");
  vi.stubEnv("RESEND_API_KEY", "");
  vi.stubEnv("RFQ_TELEGRAM_BOT_TOKEN", "");
  vi.stubEnv("RFQ_TELEGRAM_CHAT_ID", "");
  vi.stubEnv("RFQ_ZALO_BOT_TOKEN", "");
  vi.stubEnv("RFQ_ZALO_CHAT_ID", "");
  vi.stubEnv("VERCEL_ENV", "");
  vi.stubEnv("VERCEL_URL", "");
  vi.stubEnv("VERCEL_BRANCH_URL", "");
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
        body: payload,
      }),
    );
    expect(res.status).toBe(201);
    const { reference } = await res.json();
    const lines = (await readFile(path.join(dir, "log.jsonl"), "utf8")).trim().split("\n");
    expect(lines).toHaveLength(1);
    expect(JSON.parse(lines[0] ?? "{}")).toMatchObject({
      schemaVersion: 1,
      reference,
      input: { shipping: { incoterm: "FOB" } },
    });
    expect(scheduled).toHaveLength(0); // no notifier configured
  });

  it("does not schedule direct Telegram push when RFQ_NOTIFY_MODE=outbox", async () => {
    vi.doMock("pg", () => ({
      Pool: class {
        on() {}
        async connect() {
          return { query: async () => ({ rows: [{ id: 1 }] }), release() {} };
        }
      },
    }));
    vi.stubEnv("DATABASE_URL", "postgresql://db.invalid/ppe");
    vi.stubEnv("RFQ_NOTIFY_MODE", "outbox");
    vi.stubEnv("RFQ_TELEGRAM_BOT_TOKEN", "123:abc");
    vi.stubEnv("RFQ_TELEGRAM_CHAT_ID", "-100999");

    const { POST } = await import("./route");
    const res = await POST(
      new Request("https://vinatexvn.com/api/rfq", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: payload,
      }),
    );
    expect(res.status).toBe(201);
    expect(scheduled).toHaveLength(0);
  });

  it.each(["outbx", "outbox"])(
    "still records and notifies, with one warning, when RFQ_NOTIFY_MODE=%s has no DATABASE_URL",
    async (mode) => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      vi.stubEnv("RFQ_LOG_PATH", path.join(dir, `fallback-${mode}.jsonl`));
      vi.stubEnv("RFQ_NOTIFY_MODE", mode);
      vi.stubEnv("RFQ_TELEGRAM_BOT_TOKEN", "123:abc");
      vi.stubEnv("RFQ_TELEGRAM_CHAT_ID", "-100999");
      try {
        const { POST } = await import("./route");
        const res = await POST(
          new Request("https://vinatexvn.com/api/rfq", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: payload,
          }),
        );
        expect(res.status).toBe(201);
        expect(scheduled).toHaveLength(1);
        expect(warn).toHaveBeenCalledTimes(1);
      } finally {
        warn.mockRestore();
      }
    },
  );

  it("blocks .vercel.app preview submissions from firing into production Telegram while allowing vinatexvn.com", async () => {
    vi.stubEnv("RFQ_LOG_PATH", path.join(dir, "preview.jsonl"));
    vi.stubEnv("RFQ_NOTIFY_MODE", "direct");
    vi.stubEnv("RFQ_TELEGRAM_BOT_TOKEN", "123:abc");
    vi.stubEnv("RFQ_TELEGRAM_CHAT_ID", "-100999");
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("VERCEL_URL", "ppe-b2b-global-prod123.vercel.app");

    const { POST } = await import("./route");
    const previewRes = await POST(
      new Request("https://ppe-b2b-global-git-feat.vercel.app/api/rfq", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: payload,
      }),
    );
    expect(previewRes.status).toBe(201);
    expect(scheduled).toHaveLength(0);

    const prodRes = await POST(
      new Request("https://vinatexvn.com/api/rfq", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: payload,
      }),
    );
    expect(prodRes.status).toBe(201);
    expect(scheduled).toHaveLength(1);
  });
});
