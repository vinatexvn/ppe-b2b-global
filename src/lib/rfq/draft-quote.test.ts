import { describe, expect, it, vi } from "vitest";
import { decideRfq } from "./decision";
import {
  createDraftQuoteHandler,
  INTERNAL_SECRET_HEADER,
  MAX_DRAFT_QUOTE_BYTES,
  saveDraftQuote,
  type DraftQuoteInput,
  type DraftQuoteOutcome,
} from "./draft-quote";
import { fakePg, type Answer } from "./fake-pg";

const CODE = "RFQ-20261223-0A1B2C3D";
const at = new Date("2026-12-26T04:00:00.000Z");
const quote = {
  currency: "USD",
  incoterm: "CIF",
  destinationPort: "OMSOH",
  total: "6840.00",
  lines: [{ sku: "WX-SB-S3-01", quantity: 300, unitPrice: "22.80" }],
};

function setupDb(rfq: Record<string, unknown> | undefined, extra: Record<string, Answer> = {}) {
  return fakePg({
    "SELECT id, status": rfq ? [rfq] : [],
    ...extra,
  });
}

describe("saveDraftQuote", () => {
  it.each(["new", "quoted_draft"])(
    "locks the RFQ row and sets draft_quote + status='quoted_draft' from %s",
    async (initialStatus) => {
      const db = setupDb({ id: "rfq-1", status: initialStatus });
      const outcome = await saveDraftQuote(db.pool, { rfqCode: CODE, draftQuote: quote, at });
      expect(outcome).toBe("quoted_draft");
      expect(db.statements()).toEqual([
        "BEGIN",
        "SELECT id, status",
        "UPDATE crm_rfqs SET",
        "COMMIT",
      ]);
      expect(db.call("SELECT id, status")?.sql).toMatch(/FOR UPDATE$/);
      expect(db.call("UPDATE crm_rfqs")?.params).toEqual(["rfq-1", JSON.stringify(quote), at]);
    },
  );

  it.each([
    ["approved", "already_approved"],
    ["rejected", "already_rejected"],
  ] as const)("refuses to overwrite an RFQ that is %s", async (status, expected) => {
    const db = setupDb({ id: "rfq-1", status });
    expect(await saveDraftQuote(db.pool, { rfqCode: CODE, draftQuote: quote, at })).toBe(expected);
    expect(db.call("UPDATE crm_rfqs")).toBeUndefined();
    expect(db.statements()).toEqual(["BEGIN", "SELECT id, status", "COMMIT"]);
  });

  it("returns not_found for an unknown RFQ code", async () => {
    const db = setupDb(undefined);
    expect(await saveDraftQuote(db.pool, { rfqCode: CODE, draftQuote: quote, at })).toBe(
      "not_found",
    );
    expect(db.call("UPDATE crm_rfqs")).toBeUndefined();
  });

  it("rolls back when the UPDATE statement fails", async () => {
    const db = setupDb({ id: "rfq-1", status: "new" }, { "UPDATE crm_rfqs": new Error("db down") });
    await expect(
      saveDraftQuote(db.pool, { rfqCode: CODE, draftQuote: quote, at }),
    ).rejects.toThrow("db down");
    expect(db.statements().at(-1)).toBe("ROLLBACK");
  });

  it("unblocks decideRfq approval once draft_quote and quoted_draft are stored", async () => {
    const state: { id: string; status: string; draft_quote: unknown } = {
      id: "rfq-1",
      status: "new",
      draft_quote: null,
    };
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

    // Before draft_quote: Telegram approve returns not_quoted
    expect(
      await decideRfq(db.pool, {
        updateId: 1,
        userId: 111,
        chatId: -100999,
        action: "approve",
        rfqCode: CODE,
        at,
      }),
    ).toBe("not_quoted");

    // Save draft_quote via internal flow -> moves status to quoted_draft
    expect(await saveDraftQuote(db.pool, { rfqCode: CODE, draftQuote: quote, at })).toBe(
      "quoted_draft",
    );
    expect(state.status).toBe("quoted_draft");

    // Now Telegram approve transitions to approved and emits quote.approved
    expect(
      await decideRfq(db.pool, {
        updateId: 2,
        userId: 111,
        chatId: -100999,
        action: "approve",
        rfqCode: CODE,
        at,
      }),
    ).toBe("approved");
    expect(state.status).toBe("approved");

    // Subsequent draft-quote attempt after approval is blocked
    expect(await saveDraftQuote(db.pool, { rfqCode: CODE, draftQuote: quote, at })).toBe(
      "already_approved",
    );
  });
});

describe("createDraftQuoteHandler", () => {
  const SECRET = "internal-s3cret";

  function setupHandler(outcome: DraftQuoteOutcome | Error = "quoted_draft") {
    const save = vi.fn(async (_input: DraftQuoteInput): Promise<DraftQuoteOutcome> => {
      if (outcome instanceof Error) throw outcome;
      return outcome;
    });
    const log = vi.fn();
    const handle = createDraftQuoteHandler({
      secret: SECRET,
      save,
      now: () => at,
      log,
    });
    return { save, log, handle };
  }

  it("authenticates via Authorization Bearer or x-internal-api-secret and returns 200", async () => {
    const { handle, save } = setupHandler("quoted_draft");

    const bearerRes = await handle(
      new Request("https://vinatexvn.com/api/internal/rfq/draft-quote", {
        method: "POST",
        headers: {
          authorization: `Bearer ${SECRET}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({ rfqCode: CODE, draftQuote: quote }),
      }),
    );
    expect(bearerRes.status).toBe(200);
    expect(bearerRes.headers.get("cache-control")).toBe("no-store");
    expect(await bearerRes.json()).toEqual({
      ok: true,
      result: "quoted_draft",
      rfqCode: CODE,
      status: "quoted_draft",
      updatedAt: at.toISOString(),
    });
    expect(save).toHaveBeenCalledExactlyOnceWith({ rfqCode: CODE, draftQuote: quote, at });

    const headerRes = await handle(
      new Request("https://vinatexvn.com/api/internal/rfq/draft-quote", {
        method: "PUT",
        headers: {
          [INTERNAL_SECRET_HEADER]: SECRET,
          "content-type": "application/json",
        },
        body: JSON.stringify({ rfqCode: CODE, draftQuote: quote }),
      }),
    );
    expect(headerRes.status).toBe(200);
    expect(save).toHaveBeenCalledTimes(2);
  });

  it("rejects missing, wrong, non-Bearer or conflicting secrets with 401 before touching save", async () => {
    const { handle, save } = setupHandler();
    const body = JSON.stringify({ rfqCode: CODE, draftQuote: quote });

    for (const headers of [
      { "content-type": "application/json" },
      { "content-type": "application/json", authorization: "Bearer wrong" },
      { "content-type": "application/json", authorization: `Basic ${SECRET}` },
      { "content-type": "application/json", [INTERNAL_SECRET_HEADER]: "wrong" },
      {
        "content-type": "application/json",
        authorization: `Bearer ${SECRET}`,
        [INTERNAL_SECRET_HEADER]: "other",
      },
    ]) {
      const res = await handle(
        new Request("https://vinatexvn.com/api/internal/rfq/draft-quote", {
          method: "POST",
          headers: headers as HeadersInit,
          body,
        }),
      );
      expect(res.status).toBe(401);
    }
    expect(save).not.toHaveBeenCalled();
  });

  it("validates Content-Type (415), body size (413), JSON syntax (400) and schema (422)", async () => {
    const { handle, save } = setupHandler();
    const auth = { [INTERNAL_SECRET_HEADER]: SECRET };

    expect(
      (
        await handle(
          new Request("https://vinatexvn.com/api/internal/rfq/draft-quote", {
            method: "POST",
            headers: { ...auth, "content-type": "text/plain" },
            body: "{}",
          }),
        )
      ).status,
    ).toBe(415);

    expect(
      (
        await handle(
          new Request("https://vinatexvn.com/api/internal/rfq/draft-quote", {
            method: "POST",
            headers: { ...auth, "content-type": "application/json" },
            body: JSON.stringify({ rfqCode: CODE, draftQuote: { pad: "x".repeat(MAX_DRAFT_QUOTE_BYTES) } }),
          }),
        )
      ).status,
    ).toBe(413);

    expect(
      (
        await handle(
          new Request("https://vinatexvn.com/api/internal/rfq/draft-quote", {
            method: "POST",
            headers: { ...auth, "content-type": "application/json" },
            body: "{broken",
          }),
        )
      ).status,
    ).toBe(400);

    for (const invalid of [
      { rfqCode: "BAD-CODE", draftQuote: quote },
      { rfqCode: CODE, draftQuote: {} },
      { rfqCode: CODE, draftQuote: [] },
      { rfqCode: CODE, draftQuote: quote, extra: true },
    ]) {
      const res = await handle(
        new Request("https://vinatexvn.com/api/internal/rfq/draft-quote", {
          method: "POST",
          headers: { ...auth, "content-type": "application/json" },
          body: JSON.stringify(invalid),
        }),
      );
      expect(res.status).toBe(422);
    }
    expect(save).not.toHaveBeenCalled();
  });

  it("maps not_found to 404, final decisions to 409 and database failures to 500", async () => {
    const req = () =>
      new Request("https://vinatexvn.com/api/internal/rfq/draft-quote", {
        method: "POST",
        headers: {
          [INTERNAL_SECRET_HEADER]: SECRET,
          "content-type": "application/json",
        },
        body: JSON.stringify({ rfqCode: CODE, draftQuote: quote }),
      });

    expect((await setupHandler("not_found").handle(req())).status).toBe(404);
    expect((await setupHandler("already_approved").handle(req())).status).toBe(409);
    expect((await setupHandler("already_rejected").handle(req())).status).toBe(409);

    const failing = setupHandler(new Error("connection dropped"));
    expect((await failing.handle(req())).status).toBe(500);
    expect(failing.log).toHaveBeenCalledOnce();
  });
});
