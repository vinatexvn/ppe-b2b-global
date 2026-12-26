import { describe, expect, it, vi } from "vitest";
import type { Decision, DecisionOutcome } from "./decision";
import {
  createTelegramReplier,
  createTelegramWebhookHandler,
  mismatchReply,
  parseCallbackData,
  parseIdList,
  SECRET_HEADER,
} from "./telegram-callback";

const CODE = "RFQ-20261223-0A1B2C3D";
const at = new Date("2026-12-26T03:00:00.000Z");

const update = (over: Record<string, unknown> = {}) => ({
  update_id: 1001,
  callback_query: {
    id: "cb-1",
    from: { id: 111 },
    message: { message_id: 77, chat: { id: -100999 } },
    data: `approve:${CODE}:2`,
    ...over,
  },
});
const request = (body: unknown, secret: string | null = "hook-secret") =>
  new Request("https://vinatexvn.com/api/telegram/webhook", {
    method: "POST",
    headers: secret === null ? {} : { [SECRET_HEADER]: secret },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

function setup(outcome: DecisionOutcome | Error = "approved", over: { users?: string; secret?: string } = {}) {
  const decide = vi.fn(async (_: Decision) => {
    if (outcome instanceof Error) throw outcome;
    return outcome;
  });
  const replier = {
    answer: vi.fn(async (_id: string, _text: string) => {}),
    removeButtons: vi.fn(async (_chat: number, _message: number) => {}),
  };
  const log = vi.fn();
  const tasks: Promise<void>[] = [];
  const handle = createTelegramWebhookHandler({
    secret: over.secret ?? "hook-secret",
    allowedUserIds: parseIdList(over.users ?? "111, 222"),
    allowedChatIds: parseIdList("-100999"),
    decide,
    replier,
    schedule: (task) => void tasks.push(task()),
    now: () => at,
    log,
  });
  const send = async (req: Request) => {
    const res = await handle(req);
    await Promise.all(tasks);
    return { status: res.status, result: (await res.json()).result as string };
  };
  return { send, decide, replier, log };
}

describe("createTelegramWebhookHandler", () => {
  it.each([null, "", "wrong", "hook-secret2"])("refuses secret token %j", async (secret) => {
    const t = setup();
    expect(await t.send(request(update(), secret))).toEqual({ status: 401, result: "unauthorized" });
    expect(t.decide).not.toHaveBeenCalled();
  });

  it("refuses everything when its own secret is empty", async () => {
    const t = setup("approved", { secret: "" });
    expect((await t.send(request(update(), ""))).status).toBe(401);
  });

  it("passes an allowed press on, answers it and removes the buttons", async () => {
    const t = setup();
    expect(await t.send(request(update()))).toEqual({ status: 200, result: "approved" });
    expect(t.decide).toHaveBeenCalledExactlyOnceWith({
      updateId: 1001,
      userId: 111,
      chatId: -100999,
      action: "approve",
      rfqCode: CODE,
      quoteVersion: 2,
      at,
    });
    expect(t.replier.answer).toHaveBeenCalledExactlyOnceWith("cb-1", expect.stringContaining(CODE));
    expect(t.replier.removeButtons).toHaveBeenCalledExactlyOnceWith(-100999, 77);
  });

  it.each([
    ["user", { from: { id: 999 } }],
    ["chat", { message: { message_id: 77, chat: { id: -5 } } }],
    ["missing message", { message: undefined }],
    ["missing user", { from: undefined }],
    ["user id sent as text", { from: { id: "111" } }],
  ])("refuses a %s outside the whitelist", async (_, over) => {
    const t = setup();
    expect(await t.send(request(update(over)))).toEqual({ status: 200, result: "forbidden" });
    expect(t.decide).not.toHaveBeenCalled();
    expect(t.replier.removeButtons).not.toHaveBeenCalled();
  });

  it("refuses everyone when the whitelist is empty", async () => {
    const t = setup("approved", { users: "" });
    expect((await t.send(request(update()))).result).toBe("forbidden");
  });

  it("keeps the buttons while the RFQ has no quote", async () => {
    const t = setup("not_quoted");
    expect((await t.send(request(update()))).result).toBe("not_quoted");
    expect(t.replier.answer).toHaveBeenCalledOnce();
    expect(t.replier.removeButtons).not.toHaveBeenCalled();
  });

  it("tells the approver when the quote has changed and removes the old buttons", async () => {
    const t = setup("stale_quote");
    expect(await t.send(request(update()))).toEqual({ status: 200, result: "stale_quote" });
    expect(t.replier.answer).toHaveBeenCalledExactlyOnceWith(
      "cb-1",
      expect.stringContaining("phiên bản"),
    );
    // Telegram's limit for answerCallbackQuery
    expect(t.replier.answer.mock.calls[0]?.[1].length).toBeLessThanOrEqual(200);
    expect(t.replier.removeButtons).toHaveBeenCalledOnce();
  });

  it("names the differing SKU and keeps the buttons, so the quote can still be rejected", async () => {
    const outcome: DecisionOutcome = {
      result: "items_mismatch",
      mismatches: [
        { code: "QUANTITY_MISMATCH", sku: "WX-SB-S3-01", requestedQuantity: 600, quotedQuantity: 300 },
      ],
    };
    const t = setup(outcome);
    expect(await t.send(request(update()))).toEqual({ status: 200, result: "items_mismatch" });
    expect(t.replier.answer).toHaveBeenCalledExactlyOnceWith(
      "cb-1",
      `${CODE}: Chưa duyệt, báo giá lệch SKU/số lượng so với RFQ: WX-SB-S3-01 RFQ 600, báo giá 300.`,
    );
    expect(t.replier.removeButtons).not.toHaveBeenCalled();
    expect(t.log).toHaveBeenCalledExactlyOnceWith(expect.stringContaining(CODE), outcome);
  });

  it("says so when the lines cannot be compared, with the cause only in the log", async () => {
    const outcome: DecisionOutcome = { result: "items_unreadable", reason: "crm_rfqs.items has no lines" };
    const t = setup(outcome);
    expect(await t.send(request(update()))).toEqual({ status: 200, result: "items_unreadable" });
    const text = t.replier.answer.mock.calls[0]?.[1] ?? "";
    expect(text).toContain("không đối chiếu được SKU/số lượng");
    expect(text).not.toContain("crm_rfqs");
    expect(text.length).toBeLessThanOrEqual(200);
    expect(t.replier.removeButtons).not.toHaveBeenCalled();
    expect(t.log).toHaveBeenCalledExactlyOnceWith(expect.stringContaining(CODE), outcome);
  });

  it("stays silent on a redelivered update", async () => {
    const t = setup("duplicate_update");
    expect(await t.send(request(update()))).toEqual({ status: 200, result: "duplicate_update" });
    expect(t.replier.answer).not.toHaveBeenCalled();
  });

  it("answers 500 when the decision fails, so Telegram redelivers", async () => {
    const t = setup(new Error("db down"));
    expect(await t.send(request(update()))).toEqual({ status: 500, result: "error" });
    expect(t.replier.answer).not.toHaveBeenCalled();
  });

  it("keeps the decision when replying fails", async () => {
    const t = setup();
    t.replier.answer.mockRejectedValue(new Error("telegram answered 400"));
    expect((await t.send(request(update()))).status).toBe(200);
    expect(t.replier.removeButtons).toHaveBeenCalledOnce();
    expect(t.log).toHaveBeenCalledOnce();
  });

  it("ignores other updates and unknown buttons", async () => {
    const t = setup();
    expect((await t.send(request({ update_id: 5, message: { text: "hi" } }))).result).toBe("ignored");
    expect((await t.send(request(update({ data: "delete:all" })))).result).toBe("ignored");
    expect(t.decide).not.toHaveBeenCalled();
  });

  it("refuses malformed and oversized bodies", async () => {
    const t = setup();
    for (const body of ["{", "null", "[]", { update_id: "1" }]) {
      expect((await t.send(request(body))).status).toBe(400);
    }
    expect((await t.send(request("x".repeat(70_000)))).status).toBe(413);
  });
});

describe("mismatchReply", () => {
  it("describes missing and unexpected SKUs", () => {
    const text = mismatchReply(CODE, [
      { code: "MISSING_SKU", sku: "A", requestedQuantity: 300, quotedQuantity: 0 },
      { code: "UNEXPECTED_SKU", sku: "B", requestedQuantity: 0, quotedQuantity: 50 },
    ]);
    expect(text).toMatch(/: thiếu A \(RFQ 300\); thừa B \(báo giá 50\)\.$/);
  });

  it.each([11, 64, 500])("stays within Telegram's 200 characters with SKUs of %i", (length) => {
    const mismatches = Array.from({ length: 200 }, (_, i) => ({
      code: "QUANTITY_MISMATCH" as const,
      sku: String(i).padEnd(length, "X"),
      requestedQuantity: 100_000_000,
      quotedQuantity: 99_999_999,
    }));
    const text = mismatchReply(CODE, mismatches);
    expect(text.length).toBeLessThanOrEqual(200);
    expect(text).toContain("0XXXXXXXXXX");
    expect(text).toMatch(/và \d+ SKU khác\.$/);
  });
});

describe("parseCallbackData", () => {
  it("accepts only approve or reject with a valid RFQ code", () => {
    expect(parseCallbackData(`approve:${CODE}`)).toEqual({ action: "approve", rfqCode: CODE });
    expect(parseCallbackData(`reject:${CODE}`)).toEqual({ action: "reject", rfqCode: CODE });
    expect(parseCallbackData(`approve:${CODE}:12`)).toEqual({
      action: "approve",
      rfqCode: CODE,
      quoteVersion: 12,
    });
    for (const bad of [undefined, 1, "", "approve", "approve:", "approve:RFQ-1", `Approve:${CODE}`, `approve:${CODE}:x`, `approve:${CODE}:`, `approve:${CODE}:0`, `approve:${CODE}:1:2`]) {
      expect(parseCallbackData(bad)).toBeUndefined();
    }
  });
});

describe("parseIdList", () => {
  it("keeps numeric IDs only", () => {
    expect([...parseIdList(" 111, -100999,,abc,*,1.5 ")]).toEqual(["111", "-100999"]);
    expect(parseIdList(undefined).size).toBe(0);
  });
});

describe("createTelegramReplier", () => {
  it("calls the Bot API", async () => {
    const fetch = vi.fn<typeof globalThis.fetch>(async () => new Response("{}"));
    const replier = createTelegramReplier({ botToken: "123:abc", fetch });
    await replier.answer("cb-1", "ok");
    await replier.removeButtons(-100999, 77);
    expect(fetch.mock.calls.map((c) => String(c[0]).split("/").at(-1))).toEqual([
      "answerCallbackQuery",
      "editMessageReplyMarkup",
    ]);
  });

  it("does not reveal the bot token in errors", async () => {
    const fetch = vi.fn<typeof globalThis.fetch>(async (url) => {
      throw new Error(`cannot fetch ${url}`);
    });
    const failure = createTelegramReplier({ botToken: "123:abc", fetch }).answer("cb-1", "ok");
    await expect(failure).rejects.toThrow(/^telegram answerCallbackQuery could not be reached$/);
  });
});
