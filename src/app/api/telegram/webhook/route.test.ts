import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/server", () => ({ after: () => {} }));

const statements: string[] = [];
let quotedQuantity = 300;
vi.mock("pg", () => ({
  Pool: class {
    on() {}
    async connect() {
      return {
        async query(sql: string) {
          statements.push(sql.split(/\s+/).slice(0, 3).join(" "));
          if (sql.startsWith("INSERT INTO telegram_updates")) return { rows: [{ update_id: 1 }] };
          if (sql.startsWith("SELECT id, status")) {
            const items = [{ sku: "WX-SB-S3-01", quantity: 300 }];
            const lines = [{ sku: "WX-SB-S3-01", quantity: quotedQuantity }];
            const draft_quote = { schemaVersion: 1, version: 1, lines };
            return { rows: [{ id: "1", status: "quoted_draft", items, draft_quote }] };
          }
          return { rows: [] };
        },
        release() {},
      };
    }
  },
}));

const press = (secret: string) =>
  new Request("https://vinatexvn.com/api/telegram/webhook", {
    method: "POST",
    headers: { "x-telegram-bot-api-secret-token": secret },
    body: JSON.stringify({
      update_id: 1,
      callback_query: {
        id: "cb",
        from: { id: 111 },
        message: { message_id: 7, chat: { id: -100999 } },
        data: "approve:RFQ-20261223-0A1B2C3D:1",
      },
    }),
  });

beforeEach(() => {
  statements.length = 0;
  quotedQuantity = 300;
  vi.resetModules();
  vi.stubEnv("DATABASE_URL", "postgresql://db.invalid/ppe");
  vi.stubEnv("TELEGRAM_WEBHOOK_SECRET", "hook-secret");
  vi.stubEnv("TELEGRAM_ALLOWED_USER_IDS", "111");
  vi.stubEnv("TELEGRAM_ALLOWED_CHAT_IDS", "-100999");
  vi.stubEnv("TELEGRAM_BOT_TOKEN", "");
  vi.stubEnv("RFQ_TELEGRAM_BOT_TOKEN", "");
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("POST /api/telegram/webhook wiring", () => {
  it("approves through PostgreSQL", async () => {
    const { POST } = await import("./route");
    const res = await POST(press("hook-secret"));
    expect([res.status, await res.json()]).toEqual([200, { ok: true, result: "approved" }]);
    expect(statements).toContain("INSERT INTO erp_orders");
    expect(statements.at(-1)).toBe("COMMIT");
  });

  it("refuses a stored quote that differs from the RFQ, keeping only update_id", async () => {
    quotedQuantity = 200;
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { POST } = await import("./route");
    const res = await POST(press("hook-secret"));
    expect([res.status, await res.json()]).toEqual([200, { ok: true, result: "items_mismatch" }]);
    expect(statements).toEqual(["BEGIN", "INSERT INTO telegram_updates", "SELECT id, status,", "COMMIT"]);
  });

  it("reads the secret and the whitelist from the environment", async () => {
    vi.stubEnv("TELEGRAM_ALLOWED_USER_IDS", "");
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { POST } = await import("./route");
    expect((await POST(press("wrong"))).status).toBe(401);
    expect(await (await POST(press("hook-secret"))).json()).toMatchObject({ result: "forbidden" });
    expect(statements).toEqual([]);
  });

  it.each(["DATABASE_URL", "TELEGRAM_WEBHOOK_SECRET"])("answers 503 without %s", async (name) => {
    vi.stubEnv(name, "");
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { POST } = await import("./route");
    expect((await POST(press("hook-secret"))).status).toBe(503);
  });
});
