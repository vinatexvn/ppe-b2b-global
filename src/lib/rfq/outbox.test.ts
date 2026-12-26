import { describe, expect, it, vi } from "vitest";
import type { QuoteDraftedEvent } from "../../../contracts/quote-drafted";
import type { RfqCreatedEvent } from "../../../contracts/rfq-created";
import { fakePg, type Answer } from "./fake-pg";
import { signWebhook, SIGNATURE_HEADER, TIMESTAMP_HEADER } from "./notify";
import {
  MAX_ATTEMPTS,
  MAX_BATCH_SIZE,
  outboxChannelsFromEnv,
  processOutboxBatch,
  retryDelaySeconds,
  type OutboxChannel,
  type OutboxEvent,
} from "./outbox";

const CODE = "RFQ-20261223-0A1B2C3D";
const payload: RfqCreatedEvent["payload"] = {
  schemaVersion: 1,
  idempotencyKey: "key-1",
  rfq: {
    schemaVersion: 1,
    reference: CODE,
    receivedAt: "2026-12-23T08:00:00.000Z",
    input: {
      companyName: "ISC Depot LLC",
      email: "buyer@example.com",
      destinationCountry: "OM",
      shipping: { incoterm: "FOB", portOfLoading: "VNCLI", certificates: [] },
      lines: [{ sku: "WX-AP-RF002", quantity: 300 }],
    },
    summary: { pricingMode: "offline_quote", lines: [], skus: [], totalUnits: 300 },
  },
};
const event: RfqCreatedEvent = {
  event_type: "rfq.created",
  idempotency_key: "rfq.created:key-1",
  payload,
};
const drafted: QuoteDraftedEvent = {
  event_type: "quote.drafted",
  idempotency_key: `quote.drafted:${CODE}:2`,
  payload: {
    schemaVersion: 1,
    rfqCode: CODE,
    companyName: "ISC Depot LLC",
    destinationCountry: "OM",
    incoterm: "CIF",
    quote: {
      schemaVersion: 1,
      version: 2,
      currency: "USD",
      lines: [{ sku: "WX-AP-RF002", quantity: 300, unitPrice: "22.80", lineTotal: "6840.00" }],
      charges: [{ label: "Freight", amount: "450.00" }],
      total: "7290.00",
    },
    draftedAt: "2026-12-26T04:00:00.000Z",
  },
};
const row = (over: Record<string, unknown> = {}) => ({
  id: "e1",
  event_type: "rfq.created",
  idempotency_key: event.idempotency_key,
  payload,
  attempts: 1,
  delivered_channels: [],
  ...over,
});
const channel = (
  name: string,
  error?: Error,
  accepts: OutboxChannel["accepts"] = ["rfq.created"],
) => {
  const deliver = vi.fn(async (_: OutboxEvent) => {
    if (error) throw error;
  });
  return { channel: name, accepts, deliver } satisfies OutboxChannel;
};
const FAIL = "UPDATE outbox_events\nSET status = 'failed'";
const FINISH = "UPDATE outbox_events\nSET status = $3";

function setup(rows: Record<string, unknown>[], extra: Record<string, Answer> = {}) {
  const db = fakePg({ "WITH due": rows, ...extra });
  const log = vi.fn();
  const finishes = () => db.calls.filter((c) => c.sql.startsWith(FINISH)).map((c) => c.params);
  const run = (channels: OutboxChannel[], batchSize?: number) =>
    processOutboxBatch({ pool: db.pool, channels, log, ...(batchSize && { batchSize }) });
  return { db, log, finishes, run };
}

describe("processOutboxBatch", () => {
  it("claims due rows with SKIP LOCKED and commits before calling any channel", async () => {
    const t = setup([row()]);
    const telegram = channel("telegram");
    telegram.deliver.mockImplementation(async () => {
      expect(t.db.statements().at(-1)).toBe("COMMIT");
    });
    expect(await t.run([telegram])).toEqual({ claimed: 1, dispatched: 1, retrying: 0, failed: 0 });
    const claim = t.db.call("WITH due");
    expect(claim?.sql).toContain("FOR UPDATE SKIP LOCKED");
    expect(claim?.sql).toContain("next_attempt_at <= now()");
    expect(claim?.params.slice(0, 3)).toEqual([["rfq.created"], MAX_ATTEMPTS, 10]);
    expect(telegram.deliver).toHaveBeenCalledExactlyOnceWith(event);
    expect(t.finishes()).toEqual([["e1", 1, "dispatched", ["telegram"], null, 0]]);
  });

  it("caps the batch size", async () => {
    const t = setup([]);
    expect(await t.run([channel("telegram")], 1000)).toMatchObject({ claimed: 0 });
    expect(t.db.call("WITH due")?.params[2]).toBe(MAX_BATCH_SIZE);
  });

  it("records the error and schedules a later attempt", async () => {
    const t = setup([row({ attempts: 2 })]);
    const result = await t.run([channel("telegram", new Error("telegram answered 502"))]);
    expect(result).toMatchObject({ dispatched: 0, retrying: 1, failed: 0 });
    expect(t.finishes()).toEqual([
      ["e1", 2, "pending", [], "telegram: telegram answered 502", retryDelaySeconds(2)],
    ]);
  });

  it("gives up after the fifth attempt, not before", async () => {
    const down = channel("telegram", new Error("down"));
    const fourth = setup([row({ attempts: 4 })]);
    expect(await fourth.run([down])).toMatchObject({ retrying: 1, failed: 0 });
    const fifth = setup([row({ attempts: 5 })]);
    expect(await fifth.run([down])).toMatchObject({ retrying: 0, failed: 1 });
    expect(fifth.finishes()[0]?.[2]).toBe("failed");
  });

  it("dispatches when the fifth attempt succeeds", async () => {
    const t = setup([row({ attempts: 5 })]);
    expect(await t.run([channel("telegram")])).toMatchObject({ dispatched: 1, failed: 0 });
  });

  it("marks rows abandoned during their last attempt as failed", async () => {
    const t = setup([], { [FAIL]: [{ id: "old" }] });
    expect(await t.run([channel("telegram")])).toMatchObject({ claimed: 0, failed: 1 });
    expect(t.db.call(FAIL)?.params).toEqual([["rfq.created"], MAX_ATTEMPTS]);
  });

  it("remembers the channels that succeeded and retries only the others", async () => {
    const first = setup([row()]);
    await first.run([channel("telegram"), channel("email", new Error("resend answered 500"))]);
    expect(first.finishes()[0]?.slice(2, 5)).toEqual([
      "pending",
      ["telegram"],
      "email: resend answered 500",
    ]);

    const second = setup([row({ attempts: 2, delivered_channels: ["telegram"] })]);
    const telegram = channel("telegram");
    const email = channel("email");
    await second.run([telegram, email]);
    expect(telegram.deliver).not.toHaveBeenCalled();
    expect(email.deliver).toHaveBeenCalledOnce();
    expect(second.finishes()[0]?.slice(2, 4)).toEqual(["dispatched", ["telegram", "email"]]);
  });

  it("keeps going when one event fails or its outcome cannot be recorded", async () => {
    const t = setup([row({ id: "bad" }), row({ id: "good" })], {
      [FINISH]: (params) => {
        if (params[0] === "bad") throw new Error("connection lost");
        return [];
      },
    });
    const telegram = channel("telegram");
    expect(await t.run([telegram])).toMatchObject({ claimed: 2, dispatched: 1, retrying: 1 });
    expect(telegram.deliver).toHaveBeenCalledTimes(2);
  });

  it("does not send a payload of an unknown version", async () => {
    const t = setup([row({ payload: { schemaVersion: 2 } })]);
    const telegram = channel("telegram");
    expect(await t.run([telegram])).toMatchObject({ retrying: 1 });
    expect(telegram.deliver).not.toHaveBeenCalled();
  });

  it("sends each event only to the channels that accept its type", async () => {
    const t = setup([row(), row({ id: "e2", ...drafted })]);
    const telegram = channel("telegram", undefined, ["rfq.created", "quote.drafted"]);
    const email = channel("email");
    expect(await t.run([telegram, email])).toMatchObject({ dispatched: 2 });
    expect(t.db.call("WITH due")?.params[0]).toEqual(["rfq.created", "quote.drafted"]);
    expect(telegram.deliver.mock.calls.map(([e]) => e)).toEqual([event, drafted]);
    expect(email.deliver).toHaveBeenCalledExactlyOnceWith(event);
  });

  it("keeps bot tokens out of last_error and the log", async () => {
    const t = setup([row()]);
    const leak = new Error("Failed to parse URL from https://api.telegram.org/bot123:SECRET/sendMessage");
    await t.run([channel("telegram", leak)]);
    expect(t.finishes()[0]?.[4]).toContain("/bot***/sendMessage");
    expect(JSON.stringify([t.finishes(), t.log.mock.calls])).not.toContain("SECRET");
  });

  it("claims nothing when no channel is configured", async () => {
    const t = setup([row()]);
    await expect(t.run([])).rejects.toThrow("no delivery channel");
    expect(t.db.calls).toEqual([]);
  });
});

describe("outboxChannelsFromEnv", () => {
  const direct = {
    RFQ_NOTIFY_MODE: "outbox",
    DATABASE_URL: "postgresql://db.invalid/ppe",
    RFQ_TELEGRAM_BOT_TOKEN: "123:abc",
    RFQ_TELEGRAM_CHAT_ID: "-100999",
    RFQ_ZALO_BOT_TOKEN: "zalo-token",
    RFQ_ZALO_CHAT_ID: "42",
    RESEND_API_KEY: "re_test",
    RFQ_EMAIL_FROM: "rfq@example.com",
    RFQ_EMAIL_TO: "sales@example.com",
  };
  const okFetch = () => vi.fn<typeof fetch>(async () => new Response("{}"));

  it("takes over Telegram, email and Zalo when RFQ_NOTIFY_MODE=outbox", () => {
    expect(outboxChannelsFromEnv(direct).map((c) => c.channel)).toEqual([
      "email",
      "telegram",
      "zalo",
    ]);
  });

  it("shows the total and binds both buttons to the version of a drafted quote", async () => {
    const fetch = okFetch();
    const channels = outboxChannelsFromEnv(direct, { fetch });
    expect(channels.filter((c) => c.accepts.includes("quote.drafted")).map((c) => c.channel)).toEqual(
      ["telegram"],
    );
    await channels.find((c) => c.channel === "telegram")?.deliver(drafted);
    const body = JSON.parse(String(fetch.mock.calls[0]?.[1]?.body));
    expect(body.text).toContain(`[BÁO GIÁ v2] ${CODE}`);
    expect(body.text).toContain("TỔNG TIỀN: 7290.00 USD");
    expect(body.text).toContain("WX-AP-RF002: 300 x 22.80 = 6840.00");
    expect(body.text).toContain("Freight: 450.00");
    const buttons = body.reply_markup.inline_keyboard.flat() as { callback_data: string }[];
    expect(buttons.map((b) => b.callback_data)).toEqual([`approve:${CODE}:2`, `reject:${CODE}:2`]);
    // Telegram's limit for callback_data
    for (const b of buttons) expect(Buffer.byteLength(b.callback_data)).toBeLessThanOrEqual(64);
  });

  it("keeps the total visible when a long quote is cut", async () => {
    const fetch = okFetch();
    const line = { sku: "WX-AP-RF002", quantity: 300, unitPrice: "22.80", lineTotal: "6840.00" };
    const long = {
      ...drafted,
      payload: {
        ...drafted.payload,
        quote: { ...drafted.payload.quote, lines: Array.from({ length: 200 }, () => line) },
      },
    };
    const channels = outboxChannelsFromEnv(direct, { fetch });
    await channels.find((c) => c.channel === "telegram")?.deliver(long);
    const { text } = JSON.parse(String(fetch.mock.calls[0]?.[1]?.body)) as { text: string };
    expect(text.length).toBeLessThanOrEqual(4096);
    expect(text).toContain("TỔNG TIỀN: 7290.00 USD");
    expect(text).toContain("cắt bớt");
  });

  it("offers only rejection on a new RFQ, which has no price yet", async () => {
    const fetch = okFetch();
    const telegram = outboxChannelsFromEnv(direct, { fetch }).find((c) => c.channel === "telegram");
    await telegram?.deliver(event);
    const body = JSON.parse(String(fetch.mock.calls[0]?.[1]?.body));
    const buttons = body.reply_markup.inline_keyboard.flat() as { callback_data: string }[];
    expect(buttons.map((b) => b.callback_data)).toEqual([`reject:${CODE}`]);
  });

  it("falls back to TELEGRAM_BOT_TOKEN", async () => {
    const fetch = okFetch();
    const env = { TELEGRAM_BOT_TOKEN: "456:def", RFQ_TELEGRAM_CHAT_ID: "-100999" };
    await outboxChannelsFromEnv(env, { fetch })[0]?.deliver(event);
    expect(String(fetch.mock.calls[0]?.[0])).toContain("/bot456:def/");
  });

  it("uses only n8n when its webhook is set, with a signed event", async () => {
    const fetch = okFetch();
    const channels = outboxChannelsFromEnv(
      {
        ...direct,
        OUTBOX_N8N_WEBHOOK_URL: "https://n8n.example.com/webhook/rfq",
        INTERNAL_API_SECRET: "s3cret",
      },
      { fetch },
    );
    expect(channels.map((c) => c.channel)).toEqual(["n8n"]);
    expect(channels[0]?.accepts).toEqual(["rfq.created", "quote.drafted"]);
    await channels[0]?.deliver(event);
    const init = fetch.mock.calls[0]?.[1];
    const headers = init?.headers as Record<string, string>;
    expect(JSON.parse(String(init?.body))).toEqual(event);
    expect(headers[SIGNATURE_HEADER]).toBe(
      signWebhook("s3cret", headers[TIMESTAMP_HEADER] ?? "", String(init?.body)),
    );
  });

  it("refuses to send unsigned events to n8n", () => {
    expect(() =>
      outboxChannelsFromEnv({ OUTBOX_N8N_WEBHOOK_URL: "https://n8n.example.com/x" }),
    ).toThrow("INTERNAL_API_SECRET");
  });

  it("has no channel in a preview environment", () => {
    expect(outboxChannelsFromEnv({ ...direct, VERCEL_ENV: "preview" })).toEqual([]);
    expect(
      outboxChannelsFromEnv({
        VERCEL_ENV: "preview",
        OUTBOX_N8N_WEBHOOK_URL: "https://n8n.example.com/x",
        INTERNAL_API_SECRET: "s",
      }),
    ).toEqual([]);
  });
});

describe("retryDelaySeconds", () => {
  it("grows from one minute to about an hour", () => {
    expect([1, 2, 3, 4].map(retryDelaySeconds)).toEqual([60, 240, 960, 3840]);
  });
});
