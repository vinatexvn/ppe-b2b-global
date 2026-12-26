import { describe, expect, it, vi } from "vitest";
import { decideRfq } from "./decision";
import {
  createDraftQuoteHandler,
  INTERNAL_SECRET_HEADER,
  MAX_DRAFT_QUOTE_BYTES,
  parseDraftQuotePayload,
  saveDraftQuote,
  type DraftQuoteInput,
  type DraftQuoteOutcome,
  type PricedQuote,
} from "./draft-quote";
import { fakePg, type Answer } from "./fake-pg";

const CODE = "RFQ-20261223-0A1B2C3D";
const at = new Date("2026-12-26T04:00:00.000Z");
const input = {
  schemaVersion: 1,
  currency: "USD",
  lines: [{ sku: "WX-SB-S3-01", quantity: 300, unitPrice: "22.80" }],
  charges: [{ label: "Freight", amount: "450.00" }],
  total: "7290.00",
};
const priced: PricedQuote = {
  schemaVersion: 1,
  currency: "USD",
  lines: [{ sku: "WX-SB-S3-01", quantity: 300, unitPrice: "22.80", lineTotal: "6840.00" }],
  charges: [{ label: "Freight", amount: "450.00" }],
  total: "7290.00",
};
const rfq = {
  id: "rfq-1",
  status: "new",
  // two sizes of one SKU, quoted as a single line
  items: [
    { sku: "WX-SB-S3-01", quantity: 100, size: "42" },
    { sku: "WX-SB-S3-01", quantity: 200, size: "43" },
  ] as unknown,
  draft_quote: null as unknown,
  company_name: "ISC Depot LLC",
  country_code: "OM",
  incoterm: "CIF",
};

function setupDb(row: Record<string, unknown> | undefined, extra: Record<string, Answer> = {}) {
  return fakePg({ "SELECT id, status": row ? [row] : [], ...extra });
}
const save = (db: ReturnType<typeof fakePg>, draftQuote = priced) =>
  saveDraftQuote(db.pool, { rfqCode: CODE, draftQuote, at });

describe("saveDraftQuote", () => {
  it("stores version 1 and its quote.drafted event in one transaction", async () => {
    const db = setupDb(rfq);
    expect(await save(db)).toEqual({ result: "quoted_draft", version: 1, unchanged: false });
    expect(db.statements()).toEqual([
      "BEGIN",
      "SELECT id, status,",
      "UPDATE crm_rfqs SET",
      "INSERT INTO outbox_events",
      "COMMIT",
    ]);
    expect(db.call("SELECT id, status")?.sql).toMatch(/FOR UPDATE$/);
    const quote = { ...priced, version: 1 };
    const [id, stored, updatedAt] = db.call("UPDATE crm_rfqs")?.params ?? [];
    expect([id, JSON.parse(String(stored)), updatedAt]).toEqual(["rfq-1", quote, at]);

    const [type, key, payload] = db.call("INSERT INTO outbox_events")?.params ?? [];
    expect([type, key]).toEqual(["quote.drafted", `quote.drafted:${CODE}:1`]);
    expect(JSON.parse(String(payload))).toEqual({
      schemaVersion: 1,
      rfqCode: CODE,
      companyName: "ISC Depot LLC",
      destinationCountry: "OM",
      incoterm: "CIF",
      quote,
      draftedAt: at.toISOString(),
    });
  });

  it("gives changed content the next version", async () => {
    const stored = { ...priced, version: 4, total: "1.00" };
    const db = setupDb({ ...rfq, status: "quoted_draft", draft_quote: stored });
    expect(await save(db)).toEqual({ result: "quoted_draft", version: 5, unchanged: false });
    expect(db.call("INSERT INTO outbox_events")?.params[1]).toBe(`quote.drafted:${CODE}:5`);
  });

  it("keeps the version and sends nothing when the same quote is repeated", async () => {
    // jsonb does not keep the order of keys
    const stored = Object.fromEntries(Object.entries({ ...priced, version: 4 }).reverse());
    const db = setupDb({ ...rfq, status: "quoted_draft", draft_quote: stored });
    expect(await save(db)).toEqual({ result: "quoted_draft", version: 4, unchanged: true });
    expect(db.statements()).toEqual(["BEGIN", "SELECT id, status,", "COMMIT"]);
  });

  it.each([
    ["approved", "already_approved"],
    ["rejected", "already_rejected"],
  ])("refuses to overwrite an RFQ that is %s", async (status, result) => {
    const db = setupDb({ ...rfq, status });
    expect(await save(db)).toEqual({ result });
    expect(db.statements()).toEqual(["BEGIN", "SELECT id, status,", "COMMIT"]);
  });

  it.each([
    [
      "a missing SKU",
      [...(rfq.items as object[]), { sku: "WX-GL-01", quantity: 300 }],
      [{ code: "MISSING_SKU", sku: "WX-GL-01", requestedQuantity: 300, quotedQuantity: 0 }],
    ],
    [
      "an unexpected SKU",
      [{ sku: "WX-GL-01", quantity: 300 }],
      [
        { code: "MISSING_SKU", sku: "WX-GL-01", requestedQuantity: 300, quotedQuantity: 0 },
        { code: "UNEXPECTED_SKU", sku: "WX-SB-S3-01", requestedQuantity: 0, quotedQuantity: 300 },
      ],
    ],
    [
      "another quantity",
      [{ sku: "WX-SB-S3-01", quantity: 600 }],
      [{ code: "QUANTITY_MISMATCH", sku: "WX-SB-S3-01", requestedQuantity: 600, quotedQuantity: 300 }],
    ],
  ])("writes nothing for a quote with %s", async (_, items, mismatches) => {
    const db = setupDb({ ...rfq, items });
    expect(await save(db)).toEqual({ result: "items_mismatch", mismatches });
    expect(db.statements()).toEqual(["BEGIN", "SELECT id, status,", "COMMIT"]);
  });

  it("refuses a mismatched quote even when it repeats the stored one", async () => {
    const items = [{ sku: "WX-SB-S3-01", quantity: 600 }];
    const stored = { ...priced, version: 4 };
    const db = setupDb({ ...rfq, items, status: "quoted_draft", draft_quote: stored });
    expect(await save(db)).toMatchObject({ result: "items_mismatch" });
  });

  it("rolls back when the stored items cannot be read", async () => {
    const db = setupDb({ ...rfq, items: [] });
    await expect(save(db)).rejects.toThrow("crm_rfqs.items");
    expect(db.statements()).toEqual(["BEGIN", "SELECT id, status,", "ROLLBACK"]);
  });

  it("reports an unknown RFQ", async () => {
    expect(await save(setupDb(undefined))).toEqual({ result: "not_found" });
  });

  it.each(["UPDATE crm_rfqs", "INSERT INTO outbox_events"])(
    "rolls back when %s fails",
    async (statement) => {
      const db = setupDb(rfq, { [statement]: new Error("db down") });
      await expect(save(db)).rejects.toThrow("db down");
      expect(db.statements().at(-1)).toBe("ROLLBACK");
      expect(db.statements()).not.toContain("COMMIT");
    },
  );

  it("lets only the button of the latest version approve", async () => {
    const state = { ...rfq };
    const db = fakePg({
      "INSERT INTO telegram_updates": [{ update_id: "1" }],
      "SELECT id, status": () => [{ ...state }],
      "UPDATE crm_rfqs\nSET draft_quote": (params) => {
        state.draft_quote = JSON.parse(String(params[1]));
        state.status = "quoted_draft";
        return [];
      },
      "UPDATE crm_rfqs SET status": (params) => {
        state.status = String(params[1]);
        return [];
      },
    });
    let updateId = 0;
    const approve = (quoteVersion?: number) =>
      decideRfq(db.pool, {
        updateId: ++updateId,
        userId: 111,
        chatId: -100999,
        action: "approve",
        rfqCode: CODE,
        ...(quoteVersion && { quoteVersion }),
        at,
      });

    expect(await approve()).toBe("not_quoted");
    await save(db);
    await save(db, { ...priced, charges: [], total: "6840.00" });
    expect(await approve()).toBe("stale_quote");
    expect(await approve(1)).toBe("stale_quote");
    expect(state.status).toBe("quoted_draft");
    expect(await approve(2)).toBe("approved");
    expect(await save(db)).toEqual({ result: "already_approved" });
  });
});

describe("parseDraftQuotePayload", () => {
  const paths = (over: Record<string, unknown>) => {
    const r = parseDraftQuotePayload({ rfqCode: CODE, draftQuote: { ...input, ...over } });
    return r.ok ? [] : r.errors.map((e) => e.path);
  };
  const line = input.lines[0];

  it("computes line totals and normalises amounts", () => {
    const loose = { ...input, charges: [{ label: " Freight ", amount: "450" }], total: "7290" };
    expect(parseDraftQuotePayload({ rfqCode: CODE, draftQuote: loose })).toEqual({
      ok: true,
      value: { rfqCode: CODE, draftQuote: priced },
    });
  });

  it("refuses a total that does not add up and names the right one", () => {
    const r = parseDraftQuotePayload({ rfqCode: CODE, draftQuote: { ...input, total: "7290.01" } });
    expect(r).toEqual({
      ok: false,
      errors: [{ path: "draftQuote.total", message: expect.stringContaining("7290.00") }],
    });
  });

  it.each([
    ["a version set by the caller", { version: 3 }, "version"],
    ["another schema version", { schemaVersion: 2 }, "schemaVersion"],
    ["an unknown currency", { currency: "GBP" }, "currency"],
    ["an inherited property as currency", { currency: "toString" }, "currency"],
    ["no lines", { lines: [] }, "lines"],
    ["a line that is not an object", { lines: [null] }, "lines[0].sku"],
    ["a fractional quantity", { lines: [{ ...line, quantity: 1.5 }] }, "lines[0].quantity"],
    ["a numeric unit price", { lines: [{ ...line, unitPrice: 22.8 }] }, "lines[0].unitPrice"],
    ["a zero unit price", { lines: [{ ...line, unitPrice: "0.00" }] }, "lines[0].unitPrice"],
    ["a line total from the caller", { lines: [{ ...line, lineTotal: "1" }] }, "lines[0].lineTotal"],
    ["a negative charge", { charges: [{ label: "x", amount: "-1" }] }, "charges[0].amount"],
    ["a label with a line break", { charges: [{ label: "a\nTỔNG", amount: "1" }] }, "charges[0].label"],
    ["a numeric total", { total: 7290 }, "total"],
  ])("refuses %s", (_, over, path) => {
    expect(paths(over)).toContain(`draftQuote.${path}`);
  });
});

describe("createDraftQuoteHandler", () => {
  const SECRET = "internal-s3cret";
  const saved: DraftQuoteOutcome = { result: "quoted_draft", version: 3, unchanged: false };

  function setup(outcome: DraftQuoteOutcome | Error = saved) {
    const saveQuote = vi.fn(async (_: DraftQuoteInput): Promise<DraftQuoteOutcome> => {
      if (outcome instanceof Error) throw outcome;
      return outcome;
    });
    const log = vi.fn();
    const handle = createDraftQuoteHandler({ secret: SECRET, save: saveQuote, now: () => at, log });
    const send = (
      body: unknown = { rfqCode: CODE, draftQuote: input },
      headers: Record<string, string> = { authorization: `Bearer ${SECRET}` },
    ) =>
      handle(
        new Request("https://vinatexvn.com/api/internal/rfq/draft-quote", {
          method: "POST",
          headers: { "content-type": "application/json", ...headers },
          body: typeof body === "string" ? body : JSON.stringify(body),
        }),
      );
    return { saveQuote, log, send };
  }

  it("saves with either secret header and answers with the version and total", async () => {
    const t = setup();
    const res = await t.send();
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(await res.json()).toEqual({
      ok: true,
      result: "quoted_draft",
      rfqCode: CODE,
      status: "quoted_draft",
      version: 3,
      unchanged: false,
      currency: "USD",
      total: "7290.00",
    });
    expect(t.saveQuote).toHaveBeenCalledExactlyOnceWith({ rfqCode: CODE, draftQuote: priced, at });
    expect((await t.send(undefined, { [INTERNAL_SECRET_HEADER]: SECRET })).status).toBe(200);
  });

  it("refuses missing, wrong, non-Bearer or conflicting secrets", async () => {
    const t = setup();
    const attempts: Record<string, string>[] = [
      {},
      { authorization: "Bearer wrong" },
      { authorization: `Basic ${SECRET}` },
      { [INTERNAL_SECRET_HEADER]: "wrong" },
      { authorization: `Bearer ${SECRET}`, [INTERNAL_SECRET_HEADER]: "other" },
    ];
    for (const headers of attempts) expect((await t.send(undefined, headers)).status).toBe(401);
    expect(t.saveQuote).not.toHaveBeenCalled();
  });

  it("validates type (415), size (413), JSON (400) and content (422) before saving", async () => {
    const t = setup();
    const auth = { authorization: `Bearer ${SECRET}` };
    expect((await t.send("{}", { ...auth, "content-type": "text/plain" })).status).toBe(415);
    expect((await t.send("x".repeat(MAX_DRAFT_QUOTE_BYTES + 1))).status).toBe(413);
    expect((await t.send("{broken")).status).toBe(400);
    for (const bad of [
      [],
      { rfqCode: "BAD-CODE", draftQuote: input },
      { rfqCode: CODE, draftQuote: { a: 1 } },
      { rfqCode: CODE, draftQuote: input, extra: true },
      { rfqCode: CODE, draftQuote: { ...input, total: "1.00" } },
    ]) {
      expect((await t.send(bad)).status).toBe(422);
    }
    expect(t.saveQuote).not.toHaveBeenCalled();
  });

  it("answers 422 with the differing lines when the quote does not match the RFQ", async () => {
    const mismatches = [
      { code: "QUANTITY_MISMATCH", sku: "WX-SB-S3-01", requestedQuantity: 600, quotedQuantity: 300 },
    ] as const;
    const res = await setup({ result: "items_mismatch", mismatches }).send();
    expect(res.status).toBe(422);
    expect(await res.json()).toEqual({
      ok: false,
      error: "items_mismatch",
      rfqCode: CODE,
      mismatches,
    });
  });

  it("maps not_found to 404, final decisions to 409 and database failures to 500", async () => {
    expect((await setup({ result: "not_found" }).send()).status).toBe(404);
    expect((await setup({ result: "already_approved" }).send()).status).toBe(409);
    expect((await setup({ result: "already_rejected" }).send()).status).toBe(409);
    const failing = setup(new Error("connection dropped"));
    expect((await failing.send()).status).toBe(500);
    expect(failing.log).toHaveBeenCalledOnce();
  });
});
