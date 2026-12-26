import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const statements: string[] = [];
let items: { sku: string; quantity: number }[] = [];
vi.mock("pg", () => ({
  Pool: class {
    on() {}
    async connect() {
      return {
        async query(sql: string) {
          statements.push(sql.split(/\s+/).slice(0, 3).join(" "));
          if (sql.startsWith("SELECT id, status")) {
            return { rows: [{ id: "rfq-1", status: "new", items }] };
          }
          return { rows: [] };
        },
        release() {},
      };
    }
  },
}));

const makeRequest = (secret: string, method: "POST" | "PUT" = "POST") =>
  new Request("https://vinatexvn.com/api/internal/rfq/draft-quote", {
    method,
    headers: {
      authorization: `Bearer ${secret}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      rfqCode: "RFQ-20261223-0A1B2C3D",
      draftQuote: {
        schemaVersion: 1,
        currency: "USD",
        lines: [{ sku: "WX-SB-S3-01", quantity: 300, unitPrice: "22.80" }],
        total: "6840.00",
      },
    }),
  });

beforeEach(() => {
  statements.length = 0;
  items = [{ sku: "WX-SB-S3-01", quantity: 300 }];
  vi.resetModules();
  vi.stubEnv("DATABASE_URL", "postgresql://db.invalid/ppe");
  vi.stubEnv("INTERNAL_API_SECRET", "internal-secret");
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("POST / PUT /api/internal/rfq/draft-quote wiring", () => {
  it("stores draft_quote and moves crm_rfqs.status to quoted_draft via PostgreSQL", async () => {
    const { POST, PUT } = await import("./route");
    const postRes = await POST(makeRequest("internal-secret", "POST"));
    expect(postRes.status).toBe(200);
    expect(await postRes.json()).toMatchObject({
      ok: true,
      result: "quoted_draft",
      rfqCode: "RFQ-20261223-0A1B2C3D",
      status: "quoted_draft",
    });
    expect(statements).toEqual([
      "BEGIN",
      "SELECT id, status,",
      "UPDATE crm_rfqs SET",
      "INSERT INTO outbox_events",
      "COMMIT",
    ]);

    const putRes = await PUT(makeRequest("internal-secret", "PUT"));
    expect(putRes.status).toBe(200);
  });

  it.each(["POST", "PUT"] as const)("%s answers 422 and stores nothing on a mismatch", async (method) => {
    items = [{ sku: "WX-SB-S3-01", quantity: 600 }];
    const route = await import("./route");
    const res = await route[method](makeRequest("internal-secret", method));
    expect(res.status).toBe(422);
    expect(await res.json()).toMatchObject({
      error: "items_mismatch",
      mismatches: [{ code: "QUANTITY_MISMATCH", requestedQuantity: 600, quotedQuantity: 300 }],
    });
    expect(statements).toEqual(["BEGIN", "SELECT id, status,", "COMMIT"]);
  });

  it("rejects unauthorized callers with 401 without touching PostgreSQL", async () => {
    const { POST } = await import("./route");
    const res = await POST(makeRequest("wrong-secret"));
    expect(res.status).toBe(401);
    expect(statements).toEqual([]);
  });

  it.each(["DATABASE_URL", "INTERNAL_API_SECRET"])("answers 503 without %s", async (name) => {
    vi.stubEnv(name, "");
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { POST } = await import("./route");
    expect((await POST(makeRequest("internal-secret"))).status).toBe(503);
  });
});
