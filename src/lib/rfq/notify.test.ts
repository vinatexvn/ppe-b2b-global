import { describe, expect, it, vi } from "vitest";
import {
  createEmailNotifier,
  createTelegramNotifier,
  createWebhookNotifier,
  dispatch,
  formatRfqChatAlert,
  formatRfqEmail,
  isPreviewEnv,
  isPreviewHost,
  notifiersFromEnv,
  notifyModeFromEnv,
  SIGNATURE_HEADER,
  signWebhook,
  TIMESTAMP_HEADER,
  type EmailMessage,
  type RfqSubmittedEvent,
} from "./notify";
import type { RfqRecord } from "./store";

const record: RfqRecord = {
  schemaVersion: 1,
  reference: "RFQ-20261223-7KQ3MZ0A",
  receivedAt: "2026-12-23T08:00:00.000Z",
  input: {
    companyName: "ISC Depot LLC",
    contactName: "Procurement",
    email: "buyer@example.com",
    destinationCountry: "OM",
    shipping: {
      incoterm: "CIF",
      portOfLoading: "VNCLI",
      destinationPort: "OMSOH",
      certificates: ["CO", "CQ"],
    },
    lines: [{ sku: "WX-CV-FR-01", quantity: 300, size: "L", color: "Navy" }],
    notes: "Need CE certificates",
  },
  summary: {
    pricingMode: "offline_quote",
    lines: [{ sku: "WX-CV-FR-01", quantity: 300, size: "L", color: "Navy" }],
    skus: [{ sku: "WX-CV-FR-01", totalQuantity: 300, moq: 300 }],
    totalUnits: 300,
  },
};
const event: RfqSubmittedEvent = { type: "rfq.submitted", record };

describe("dispatch", () => {
  it("runs every channel and reports failures without throwing", async () => {
    const ok = vi.fn(async () => {});
    const out = await dispatch(
      [
        { channel: "a", notify: async () => Promise.reject(new Error("boom")) },
        { channel: "b", notify: ok },
        { channel: "c", notify: async () => Promise.reject("text") },
      ],
      event,
    );
    expect(out).toEqual([
      { channel: "a", ok: false, error: "boom" },
      { channel: "b", ok: true },
      { channel: "c", ok: false, error: "text" },
    ]);
    expect(ok).toHaveBeenCalledWith(event);
  });
});

describe("email notifier", () => {
  it("formats a plain-text summary with shipping terms, 300 pcs quantities, and zero prices", () => {
    const { subject, text } = formatRfqEmail(record);
    expect(subject).toBe("[RFQ-20261223-7KQ3MZ0A] RFQ from ISC Depot LLC (OM, CIF)");
    expect(text).toContain("Destination: OM, port OMSOH");
    expect(text).toContain("Incoterm: CIF (loading port VNCLI)");
    expect(text).toContain("Certificates requested: CO, CQ");
    expect(text).toContain("- WX-CV-FR-01 / L / Navy: 300 pcs");
    expect(text).toContain("Total requested volume: 300 pcs");
    expect(text).not.toContain("USD");
  });

  it("keeps the subject on one line", () => {
    const evil = {
      ...record,
      input: { ...record.input, companyName: "ACME\r\nBcc: x@evil.test" },
    };
    expect(formatRfqEmail(evil).subject).not.toMatch(/[\r\n]/);
  });

  it("sends through the transport with reply-to set to the buyer", async () => {
    const sent: EmailMessage[] = [];
    const n = createEmailNotifier({
      transport: { send: async (m) => void sent.push(m) },
      from: "rfq@vinatexvn.com",
      to: ["sales@vinatexvn.com"],
    });
    await n.notify(event);
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({
      from: "rfq@vinatexvn.com",
      to: ["sales@vinatexvn.com"],
      replyTo: "buyer@example.com",
    });
    expect(() =>
      createEmailNotifier({ transport: { send: async () => {} }, from: "a@b.c", to: [] }),
    ).toThrow();
  });
});

describe("webhook notifier", () => {
  const now = () => new Date("2026-12-23T08:00:00Z");

  it("posts the event as JSON with a verifiable HMAC signature", async () => {
    const fetchMock = vi.fn(
      async (_url: URL | RequestInfo, _init?: RequestInit) => new Response(null, { status: 204 }),
    );
    const n = createWebhookNotifier({
      url: "https://hooks.example/rfq",
      secret: "s3cret",
      fetch: fetchMock as typeof fetch,
      now,
    });
    await n.notify(event);
    const [url, init] = fetchMock.mock.calls[0] ?? [];
    expect(String(url)).toBe("https://hooks.example/rfq");
    const headers = init?.headers as Record<string, string>;
    expect(headers[TIMESTAMP_HEADER]).toBe("1798012800");
    expect(headers[SIGNATURE_HEADER]).toBe(
      signWebhook("s3cret", "1798012800", String(init?.body)),
    );
    expect(JSON.parse(String(init?.body))).toEqual(event);
  });

  it("omits the signature without a secret and throws on a non-2xx answer", async () => {
    const fetchMock = vi.fn(
      async (_u: URL | RequestInfo, _i?: RequestInit) => new Response("no", { status: 500 }),
    );
    const n = createWebhookNotifier({
      url: "http://localhost:9000/hook",
      fetch: fetchMock as typeof fetch,
      now,
    });
    await expect(n.notify(event)).rejects.toThrow("webhook answered 500");
    expect(
      (fetchMock.mock.calls[0]?.[1]?.headers as Record<string, string>)[SIGNATURE_HEADER],
    ).toBeUndefined();
  });

  it("refuses plain http except for localhost", () => {
    expect(() => createWebhookNotifier({ url: "http://hooks.example/rfq" })).toThrow(/https/);
    expect(() => createWebhookNotifier({ url: "ftp://hooks.example/rfq" })).toThrow(/https/);
  });
});

describe("telegram notifier", () => {
  it("posts a zero-price alert to the Telegram Bot API and throws on non-2xx", async () => {
    const alert = formatRfqChatAlert(record);
    expect(alert).toContain("[WEB B2B RFQ] RFQ-20261223-7KQ3MZ0A");
    expect(alert).toContain("ISC Depot LLC");
    expect(alert).not.toMatch(/\$|USD/);

    const fetchMock = vi.fn(
      async (_url: URL | RequestInfo, _init?: RequestInit) =>
        new Response('{"ok":true}', { status: 200 }),
    );
    const n = createTelegramNotifier({
      botToken: "123:abc",
      chatId: "-100999",
      fetch: fetchMock as typeof fetch,
    });
    await n.notify(event);
    const [url, init] = fetchMock.mock.calls[0] ?? [];
    expect(url).toBe("https://api.telegram.org/bot123:abc/sendMessage");
    expect(JSON.parse(String(init?.body))).toEqual({
      chat_id: "-100999",
      text: alert,
    });

    fetchMock.mockResolvedValueOnce(new Response("forbidden", { status: 403 }));
    await expect(n.notify(event)).rejects.toThrow("telegram answered 403");
  });
});

describe("notifyModeFromEnv & Vercel preview guards", () => {
  it("defaults RFQ_NOTIFY_MODE to direct, and accepts direct/outbox without warning", () => {
    const warn = vi.fn();
    expect(notifyModeFromEnv({}, warn)).toBe("direct");
    expect(notifyModeFromEnv({ RFQ_NOTIFY_MODE: "  " }, warn)).toBe("direct");
    expect(notifyModeFromEnv({ RFQ_NOTIFY_MODE: "direct" }, warn)).toBe("direct");
    expect(
      notifyModeFromEnv({ RFQ_NOTIFY_MODE: " OUTBOX ", DATABASE_URL: "postgresql://db/ppe" }, warn),
    ).toBe("outbox");
    expect(warn).not.toHaveBeenCalled();
  });

  it("falls back to direct with a warning on an unknown mode", () => {
    const warn = vi.fn();
    const env = { RFQ_NOTIFY_MODE: "outbx", DATABASE_URL: "postgresql://db/ppe" };
    expect(notifyModeFromEnv(env, warn)).toBe("direct");
    expect(warn).toHaveBeenCalledExactlyOnceWith(expect.stringContaining('"outbx"'));
  });

  it.each([undefined, "", "  "])(
    "falls back to direct with a warning on outbox when DATABASE_URL is %j",
    (DATABASE_URL) => {
      const warn = vi.fn();
      expect(notifyModeFromEnv({ RFQ_NOTIFY_MODE: "outbox", DATABASE_URL }, warn)).toBe("direct");
      expect(warn).toHaveBeenCalledExactlyOnceWith(expect.stringContaining("DATABASE_URL"));
    },
  );

  it("identifies .vercel.app, preview.* and staging.* hosts without matching official production or local hosts", () => {
    expect(isPreviewHost("ppe-b2b-global-git-feat.vercel.app")).toBe(true);
    expect(isPreviewHost("PPE-Demo.Vercel.App:443")).toBe(true);
    expect(isPreviewHost("proxy.internal, ppe-demo.vercel.app.")).toBe(true);
    expect(isPreviewHost("https://ppe-b2b-global.vercel.app/api/rfq")).toBe(true);
    expect(isPreviewHost("preview.vinatexvn.com")).toBe(true);
    expect(isPreviewHost("staging.vinatexvn.com")).toBe(true);

    expect(isPreviewHost("vinatexvn.com")).toBe(false);
    expect(isPreviewHost("www.vinatexvn.com:443")).toBe(false);
    expect(isPreviewHost("evilvercel.app")).toBe(false);
    expect(isPreviewHost("localhost:3000")).toBe(false);
    expect(isPreviewHost(null)).toBe(false);
  });

  it("treats VERCEL_ENV=preview/development as preview while keeping VERCEL_ENV=production active despite VERCEL_URL", () => {
    expect(isPreviewEnv({})).toBe(false);
    expect(
      isPreviewEnv({
        VERCEL: "1",
        VERCEL_ENV: "production",
        VERCEL_URL: "ppe-b2b-global-abc123.vercel.app",
        VERCEL_BRANCH_URL: "ppe-b2b-global-git-main.vercel.app",
      }),
    ).toBe(false);
    expect(
      isPreviewEnv({
        VERCEL: "1",
        VERCEL_ENV: "preview",
        VERCEL_URL: "ppe-b2b-global-git-feat.vercel.app",
      }),
    ).toBe(true);
    expect(isPreviewEnv({ VERCEL_ENV: "development" })).toBe(true);
    expect(isPreviewEnv({ VERCEL_URL: "ppe-b2b-global-git-feat.vercel.app" })).toBe(true);
  });
});

describe("notifiersFromEnv", () => {
  const transport = { send: async () => {} };
  const allChannelsEnv = {
    RFQ_WEBHOOK_URL: "https://hooks.example/rfq",
    RESEND_API_KEY: "re_test_123",
    RFQ_EMAIL_FROM: "rfq@vinatexvn.com",
    RFQ_EMAIL_TO: "sales@vinatexvn.com",
    RFQ_TELEGRAM_BOT_TOKEN: "123:abc",
    RFQ_TELEGRAM_CHAT_ID: "999",
    RFQ_ZALO_BOT_TOKEN: "456:def",
    RFQ_ZALO_CHAT_ID: "uid_1",
  };

  it("is empty when nothing is configured", () => {
    expect(notifiersFromEnv({}, {})).toEqual([]);
  });

  it("enables webhook from env and email only with a transport", () => {
    const env = {
      RFQ_WEBHOOK_URL: "https://hooks.example/rfq",
      RFQ_EMAIL_FROM: "rfq@vinatexvn.com",
      RFQ_EMAIL_TO: "a@vinatexvn.com, b@vinatexvn.com",
    };
    expect(notifiersFromEnv(env, {}).map((n) => n.channel)).toEqual(["webhook"]);
    expect(notifiersFromEnv(env, { emailTransport: transport }).map((n) => n.channel)).toEqual([
      "webhook",
      "email",
    ]);
    expect(
      notifiersFromEnv({ RFQ_EMAIL_FROM: "rfq@vinatexvn.com" }, { emailTransport: transport }),
    ).toEqual([]);
    expect(
      notifiersFromEnv({
        RESEND_API_KEY: "re_test_123",
        RFQ_EMAIL_FROM: "rfq@vinatexvn.com",
        RFQ_EMAIL_TO: "sales@vinatexvn.com",
        RFQ_TELEGRAM_BOT_TOKEN: "123:abc",
        RFQ_TELEGRAM_CHAT_ID: "999",
        RFQ_ZALO_BOT_TOKEN: "456:def",
        RFQ_ZALO_CHAT_ID: "uid_1",
      }).map((n) => n.channel),
    ).toEqual(["email", "telegram", "zalo"]);
  });

  it("disables direct notifiers when RFQ_NOTIFY_MODE=outbox so the outbox worker does not double-send Telegram", () => {
    expect(
      notifiersFromEnv({
        ...allChannelsEnv,
        RFQ_NOTIFY_MODE: "outbox",
        DATABASE_URL: "postgresql://db/ppe",
      }),
    ).toEqual([]);
    expect(
      notifiersFromEnv({
        ...allChannelsEnv,
        RFQ_NOTIFY_MODE: "direct",
        VERCEL_ENV: "production",
        VERCEL_URL: "ppe-b2b-global-prod123.vercel.app",
      }).map((n) => n.channel),
    ).toEqual(["webhook", "email", "telegram", "zalo"]);
  });

  it("keeps every channel when RFQ_NOTIFY_MODE is misconfigured", () => {
    const all = ["webhook", "email", "telegram", "zalo"];
    for (const RFQ_NOTIFY_MODE of ["outbx", "outbox"]) {
      const env = { ...allChannelsEnv, RFQ_NOTIFY_MODE }; // no DATABASE_URL
      expect(notifiersFromEnv(env).map((n) => n.channel)).toEqual(all);
    }
  });

  it("suppresses all production notifiers on Vercel preview environments", () => {
    expect(
      notifiersFromEnv({
        ...allChannelsEnv,
        RFQ_NOTIFY_MODE: "direct",
        VERCEL_ENV: "preview",
        VERCEL_URL: "ppe-b2b-global-git-feat.vercel.app",
      }),
    ).toEqual([]);
    expect(
      notifiersFromEnv({
        ...allChannelsEnv,
        VERCEL_URL: "ppe-b2b-global-git-feat.vercel.app",
      }),
    ).toEqual([]);
  });
});
