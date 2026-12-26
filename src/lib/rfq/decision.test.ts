import { describe, expect, it } from "vitest";
import { decideRfq, orderCodeFor, type Decision } from "./decision";
import { fakePg, type Answer } from "./fake-pg";

const CODE = "RFQ-20261223-0A1B2C3D";
const at = new Date("2026-12-26T03:00:00.000Z");
const decision = (over: Partial<Decision> = {}): Decision => ({
  updateId: 1001,
  userId: 111,
  chatId: -100999,
  action: "approve",
  rfqCode: CODE,
  quoteVersion: 2,
  at,
  ...over,
});
const quoted = {
  id: "rfq-id",
  status: "quoted_draft",
  items: [
    { sku: "WX-SB-S3-01", quantity: 100, size: "42" },
    { sku: "WX-SB-S3-01", quantity: 200, size: "43" },
  ] as unknown,
  draft_quote: {
    schemaVersion: 1,
    version: 2,
    lines: [{ sku: "WX-SB-S3-01", quantity: 300, unitPrice: "22.80", lineTotal: "6840.00" }],
    total: "6840.00",
  } as Record<string, unknown>,
};
const withLines = (lines: unknown) => ({ ...quoted, draft_quote: { ...quoted.draft_quote, lines } });

function setup(rfq: Record<string, unknown> | undefined, extra: Record<string, Answer> = {}) {
  return fakePg({
    "INSERT INTO telegram_updates": [{ update_id: "1001" }],
    "SELECT id, status": rfq ? [rfq] : [],
    ...extra,
  });
}
const UNCHANGED = ["BEGIN", "INSERT INTO telegram_updates", "SELECT id, status,", "COMMIT"];

describe("decideRfq", () => {
  it("approves, creates the draft order and the event in one transaction", async () => {
    const db = setup(quoted);
    expect(await decideRfq(db.pool, decision())).toBe("approved");
    expect(db.statements()).toEqual([
      "BEGIN",
      "INSERT INTO telegram_updates",
      "SELECT id, status,",
      "UPDATE crm_rfqs SET",
      "INSERT INTO erp_orders",
      "INSERT INTO outbox_events",
      "COMMIT",
    ]);
    expect(db.call("INSERT INTO telegram_updates")?.params).toEqual([
      1001,
      111,
      -100999,
      `approve:${CODE}:2`,
    ]);
    expect(db.call("SELECT id, status")?.sql).toMatch(/FOR UPDATE$/);
    expect(db.call("UPDATE crm_rfqs")?.params).toEqual(["rfq-id", "approved", at]);

    const order = db.call("INSERT INTO erp_orders");
    expect(order?.params).toEqual(["rfq-id", "SO-20261223-0A1B2C3D", "telegram:111", at]);
    expect(order?.sql).toMatch(/draft_quote, 'draft_order'/);

    const [type, key, payload] = db.call("INSERT INTO outbox_events")?.params ?? [];
    expect([type, key]).toEqual(["quote.approved", `quote.approved:${CODE}`]);
    expect(JSON.parse(String(payload))).toEqual({
      schemaVersion: 1,
      rfqCode: CODE,
      orderCode: orderCodeFor(CODE),
      quoteVersion: 2,
      approvedBy: "telegram:111",
      approvedChannel: "telegram",
      approvedAt: at.toISOString(),
    });
  });

  it.each([
    ["status new", { ...quoted, status: "new" }],
    ["no draft_quote", { ...quoted, draft_quote: null }],
    ["an empty draft_quote", { ...quoted, draft_quote: {} }],
    ["a draft_quote outside the contract", { ...quoted, draft_quote: { a: 1 } }],
    ["a draft_quote without a usable version", { ...quoted, draft_quote: { schemaVersion: 1, version: "2" } }],
  ])("does not approve with %s", async (_, rfq) => {
    const db = setup(rfq);
    expect(await decideRfq(db.pool, decision())).toBe("not_quoted");
    expect(db.statements()).toEqual(UNCHANGED);
  });

  it.each(["new", "quoted_draft"])("rejects from status %s without an order or event", async (status) => {
    const db = setup({ ...quoted, status });
    expect(await decideRfq(db.pool, decision({ action: "reject", quoteVersion: undefined }))).toBe("rejected");
    expect(db.call("UPDATE crm_rfqs")?.params).toEqual(["rfq-id", "rejected", at]);
    expect(db.call("INSERT INTO erp_orders")).toBeUndefined();
    expect(db.call("INSERT INTO outbox_events")).toBeUndefined();
  });

  it.each([
    ["approve", "approved", "already_approved"],
    ["reject", "approved", "already_approved"],
    ["approve", "rejected", "already_rejected"],
    ["reject", "rejected", "already_rejected"],
  ] as const)("changes nothing on %s when already %s", async (action, status, outcome) => {
    const db = setup({ ...quoted, status });
    expect(await decideRfq(db.pool, decision({ action }))).toBe(outcome);
    expect(db.statements()).toEqual(UNCHANGED);
  });

  it.each([
    ["approve", 1],
    ["approve", 3],
    ["approve", undefined],
    ["reject", 1],
  ] as const)("refuses to %s with version %s when version 2 is stored", async (action, quoteVersion) => {
    const db = setup(quoted);
    expect(await decideRfq(db.pool, decision({ action, quoteVersion }))).toBe("stale_quote");
    expect(db.statements()).toEqual(UNCHANGED);
  });

  it("rejects the version its message shows", async () => {
    expect(await decideRfq(setup(quoted).pool, decision({ action: "reject" }))).toBe("rejected");
  });

  it.each([
    [
      "quantity",
      [{ sku: "WX-SB-S3-01", quantity: 200 }],
      [{ code: "QUANTITY_MISMATCH", sku: "WX-SB-S3-01", requestedQuantity: 300, quotedQuantity: 200 }],
    ],
    [
      "SKU",
      [{ sku: "OLD-01", quantity: 300 }],
      [
        { code: "MISSING_SKU", sku: "WX-SB-S3-01", requestedQuantity: 300, quotedQuantity: 0 },
        { code: "UNEXPECTED_SKU", sku: "OLD-01", requestedQuantity: 0, quotedQuantity: 300 },
      ],
    ],
  ])("does not approve a quote stored earlier with another %s", async (_, lines, mismatches) => {
    const db = setup(withLines(lines));
    expect(await decideRfq(db.pool, decision())).toEqual({ result: "items_mismatch", mismatches });
    // no status change, order or event, while update_id is committed
    expect(db.statements()).toEqual(UNCHANGED);
    expect(db.call("SELECT id, status")?.sql).toMatch(/\bitems\b.*FOR UPDATE$/);
  });

  it.each([
    ["missing items", { ...quoted, items: null }, "crm_rfqs.items"],
    ["empty items", { ...quoted, items: [] }, "crm_rfqs.items"],
    ["damaged items", { ...quoted, items: [{ sku: "WX-SB-S3-01", quantity: "300" }] }, "crm_rfqs.items[0]"],
    ["no quote lines", withLines(undefined), "crm_rfqs.draft_quote.lines"],
    ["a damaged quote line", withLines([null]), "crm_rfqs.draft_quote.lines[0]"],
  ])("does not approve with %s", async (_, rfq, reason) => {
    const db = setup(rfq);
    expect(await decideRfq(db.pool, decision())).toEqual({
      result: "items_unreadable",
      reason: expect.stringContaining(reason),
    });
    expect(db.statements()).toEqual(UNCHANGED);
  });

  it("checks the version before the lines", async () => {
    const db = setup({ ...quoted, items: [] });
    expect(await decideRfq(db.pool, decision({ quoteVersion: 1 }))).toBe("stale_quote");
  });

  it("still rejects a quote that does not match", async () => {
    const db = setup(withLines([{ sku: "OLD-01", quantity: 1 }]));
    expect(await decideRfq(db.pool, decision({ action: "reject" }))).toBe("rejected");
  });

  it("reports an unknown RFQ", async () => {
    expect(await decideRfq(setup(undefined).pool, decision())).toBe("not_found");
  });

  it("stops at a repeated update_id", async () => {
    const db = setup(quoted, { "INSERT INTO telegram_updates": [] });
    expect(await decideRfq(db.pool, decision())).toBe("duplicate_update");
    expect(db.statements()).toEqual(["BEGIN", "INSERT INTO telegram_updates", "COMMIT"]);
  });

  it.each(["UPDATE crm_rfqs", "INSERT INTO erp_orders", "INSERT INTO outbox_events"])(
    "rolls everything back, update_id included, when %s fails",
    async (statement) => {
      const db = setup(quoted, { [statement]: new Error("db down") });
      await expect(decideRfq(db.pool, decision())).rejects.toThrow("db down");
      expect(db.statements().at(-1)).toBe("ROLLBACK");
      expect(db.statements()).not.toContain("COMMIT");
    },
  );
});
