import { describe, expect, it, vi } from "vitest";
import {
  createEmailNotifier,
  createWebhookNotifier,
  dispatch,
  formatRfqEmail,
  notifiersFromEnv,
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

describe("notifiersFromEnv", () => {
  const transport = { send: async () => {} };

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
});
