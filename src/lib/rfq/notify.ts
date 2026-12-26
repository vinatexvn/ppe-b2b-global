/**
 * Notification adapters for submitted RFQs. Each channel implements RfqNotifier;
 * dispatch() runs them all and never throws, so one failing channel cannot block another.
 */
import { createHmac } from "node:crypto";
import type { QuoteDraftedPayloadV1 } from "../../../contracts/quote-drafted";
import type { RfqRecord } from "./store";

export interface RfqSubmittedEvent {
  readonly type: "rfq.submitted";
  readonly record: RfqRecord;
}

export interface RfqNotifier {
  readonly channel: string;
  notify(event: RfqSubmittedEvent): Promise<void>;
}

export type NotifyOutcome =
  | { readonly channel: string; readonly ok: true }
  | { readonly channel: string; readonly ok: false; readonly error: string };

export async function dispatch(
  notifiers: readonly RfqNotifier[],
  event: RfqSubmittedEvent,
): Promise<NotifyOutcome[]> {
  const settled = await Promise.allSettled(notifiers.map((n) => n.notify(event)));
  return settled.map((s, i) => {
    const channel = notifiers[i]?.channel ?? "unknown";
    return s.status === "fulfilled"
      ? { channel, ok: true as const }
      : {
          channel,
          ok: false as const,
          error: s.reason instanceof Error ? s.reason.message : String(s.reason),
        };
  });
}

// ---------------------------------------------------------------- email

export interface EmailMessage {
  readonly from: string;
  readonly to: readonly string[];
  readonly replyTo?: string;
  readonly subject: string;
  readonly text: string;
}

export interface EmailTransport {
  send(message: EmailMessage): Promise<void>;
}

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

/** Plain-text summary for the sales inbox (quantities & specs only; priced offline). */
export function formatRfqEmail(record: RfqRecord): { subject: string; text: string } {
  const { input: r, summary: q } = record;
  const s = r.shipping;
  const subject = oneLine(
    `[${record.reference}] RFQ from ${r.companyName} (${r.destinationCountry}, ${s.incoterm})`,
  );
  const text = [
    `Reference: ${record.reference}`,
    `Received: ${record.receivedAt}`,
    `Company: ${r.companyName}`,
    ...(r.contactName ? [`Contact: ${r.contactName}`] : []),
    `Email: ${r.email}`,
    `Destination: ${r.destinationCountry}${s.destinationPort ? `, port ${s.destinationPort}` : ""}`,
    `Incoterm: ${s.incoterm} (loading port ${s.portOfLoading})`,
    `Certificates requested: ${s.certificates.length ? s.certificates.join(", ") : "none"}`,
    "",
    "Requested Lines (MOQ: 300 pcs/SKU):",
    ...q.lines.map(
      (l) =>
        `- ${l.sku}${l.size ? ` / ${l.size}` : ""}${l.color ? ` / ${l.color}` : ""}: ${l.quantity} pcs`,
    ),
    "",
    `Total requested volume: ${q.totalUnits} pcs (Priced offline by VTGS B2B Export Desk)`,
    ...(r.notes ? ["", "Buyer notes:", r.notes] : []),
  ].join("\n");
  return { subject, text };
}

export function createEmailNotifier(opts: {
  readonly transport: EmailTransport;
  readonly from: string;
  readonly to: readonly string[];
}): RfqNotifier {
  if (opts.to.length === 0) throw new Error("email notifier needs at least one recipient");
  return {
    channel: "email",
    async notify({ record }) {
      const { subject, text } = formatRfqEmail(record);
      await opts.transport.send({
        from: opts.from,
        to: opts.to,
        replyTo: record.input.email,
        subject,
        text,
      });
    },
  };
}

export function createResendEmailTransport(opts: {
  readonly apiKey: string;
  readonly timeoutMs?: number;
  readonly fetch?: typeof fetch;
}): EmailTransport {
  const doFetch = opts.fetch ?? fetch;
  return {
    async send(message) {
      const res = await doFetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          authorization: `Bearer ${opts.apiKey}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          from: message.from,
          to: message.to,
          ...(message.replyTo && { reply_to: message.replyTo }),
          subject: message.subject,
          text: message.text,
        }),
        signal: AbortSignal.timeout(opts.timeoutMs ?? 6000),
      });
      if (!res.ok) throw new Error(`resend answered ${res.status}`);
    },
  };
}

// ---------------------------------------------------------------- webhook

export const SIGNATURE_HEADER = "x-rfq-signature";
export const TIMESTAMP_HEADER = "x-rfq-timestamp";

export function signWebhook(secret: string, timestamp: string, body: string): string {
  return `sha256=${createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex")}`;
}

export interface WebhookOptions {
  readonly url: string;
  readonly secret?: string;
  readonly timeoutMs?: number;
  readonly fetch?: typeof fetch;
  readonly now?: () => Date;
}

/** Posts JSON to a webhook, signed when a secret is given; rejects unless the answer is 2xx. */
export function createWebhookSender(opts: WebhookOptions): (content: unknown) => Promise<void> {
  const url = new URL(opts.url);
  const local =
    url.hostname === "localhost" || url.hostname === "127.0.0.1" || url.hostname === "[::1]";
  if (url.protocol !== "https:" && !(local && url.protocol === "http:")) {
    throw new Error("webhook URL must use https (http is allowed only for localhost)");
  }
  const doFetch = opts.fetch ?? fetch;
  const now = opts.now ?? (() => new Date());
  return async (content) => {
    const body = JSON.stringify(content);
    const timestamp = String(Math.floor(now().getTime() / 1000));
    const headers: Record<string, string> = {
      "content-type": "application/json",
      [TIMESTAMP_HEADER]: timestamp,
    };
    if (opts.secret) headers[SIGNATURE_HEADER] = signWebhook(opts.secret, timestamp, body);
    const res = await doFetch(url, {
      method: "POST",
      headers,
      body,
      signal: AbortSignal.timeout(opts.timeoutMs ?? 5000),
      redirect: "error",
    });
    if (!res.ok) throw new Error(`webhook answered ${res.status}`);
  };
}

export function createWebhookNotifier(opts: WebhookOptions): RfqNotifier {
  return { channel: "webhook", notify: createWebhookSender(opts) };
}

// ---------------------------------------------------------------- Telegram & Zalo Bot direct push

export function formatRfqChatAlert(record: RfqRecord): string {
  const { input: r, summary: q } = record;
  const s = r.shipping;
  const linesText = q.lines
    .map((l) => `${l.sku}${l.size ? ` (${l.size})` : ""}${l.color ? ` ${l.color}` : ""} x ${l.quantity} pcs`)
    .join("; ");
  return [
    `[WEB B2B RFQ] ${record.reference}`,
    `Buyer: ${r.companyName}${r.contactName ? ` — ${r.contactName}` : ""}`,
    `Email: ${r.email} | Market: ${r.destinationCountry} (${s.incoterm}${s.destinationPort ? ` -> ${s.destinationPort}` : ""})`,
    `Items (${q.totalUnits} pcs): ${linesText}`,
    ...(r.notes ? [`Notes: ${r.notes.slice(0, 300)}`] : []),
    `CRM quick import: /khach ${r.companyName} (${r.destinationCountry}) - ${r.email} - can bao gia ${s.incoterm} ${linesText}`,
  ].join("\n");
}

type InlineKeyboard = {
  readonly inline_keyboard: readonly (readonly { readonly text: string; readonly callback_data: string }[])[];
};

// Both keyboards are handled by POST /api/telegram/webhook (src/lib/rfq/telegram-callback.ts).

/** A new RFQ has no price yet, so it can only be turned down. */
export function newRfqKeyboard(rfqCode: string): InlineKeyboard {
  return { inline_keyboard: [[{ text: "❌ Từ chối", callback_data: `reject:${rfqCode}` }]] };
}

/** Buttons bound to the quote version shown in the message. */
export function quoteKeyboard(rfqCode: string, version: number): InlineKeyboard {
  return {
    inline_keyboard: [
      [
        { text: `✅ Duyệt v${version}`, callback_data: `approve:${rfqCode}:${version}` },
        { text: "❌ Từ chối", callback_data: `reject:${rfqCode}:${version}` },
      ],
    ],
  };
}

/** The total comes first, so cutting a long message never hides it. */
export function formatQuoteAlert(p: QuoteDraftedPayloadV1): string {
  const { quote: q } = p;
  return [
    `[BÁO GIÁ v${q.version}] ${p.rfqCode}`,
    `Khách: ${p.companyName} (${p.destinationCountry}, ${p.incoterm})`,
    `TỔNG TIỀN: ${q.total} ${q.currency}`,
    ...(q.version > 1 ? [`Thay cho v${q.version - 1}; nút ở các tin trước không còn hiệu lực.`] : []),
    "",
    `Dòng hàng (${q.lines.length}):`,
    ...q.lines.map((l) => `- ${l.sku}: ${l.quantity} x ${l.unitPrice} = ${l.lineTotal}`),
    ...(q.charges.length > 0 ? [`Phụ phí (${q.charges.length}):`] : []),
    ...q.charges.map((c) => `- ${c.label}: ${c.amount}`),
  ].join("\n");
}

export interface TelegramOptions {
  readonly botToken: string;
  readonly chatId: string;
  readonly timeoutMs?: number;
  readonly fetch?: typeof fetch;
}

const TELEGRAM_TEXT_LIMIT = 3900;

export function createTelegramSender(
  opts: TelegramOptions,
): (text: string, keyboard?: InlineKeyboard) => Promise<void> {
  const doFetch = opts.fetch ?? fetch;
  return async (text, keyboard) => {
    const cut = "\n… (tin đã bị cắt bớt)";
    const res = await doFetch(`https://api.telegram.org/bot${opts.botToken}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: opts.chatId,
        text:
          text.length > TELEGRAM_TEXT_LIMIT
            ? `${text.slice(0, TELEGRAM_TEXT_LIMIT - cut.length)}${cut}`
            : text,
        ...(keyboard && { reply_markup: keyboard }),
      }),
      signal: AbortSignal.timeout(opts.timeoutMs ?? 5000),
    });
    if (!res.ok) throw new Error(`telegram answered ${res.status}`);
  };
}

export function createTelegramNotifier(
  opts: TelegramOptions & {
    /** Adds the reject button; it needs the RFQ to be in PostgreSQL. */
    readonly decisionButtons?: boolean;
  },
): RfqNotifier {
  const send = createTelegramSender(opts);
  return {
    channel: "telegram",
    notify: ({ record }) =>
      send(
        formatRfqChatAlert(record),
        opts.decisionButtons ? newRfqKeyboard(record.reference) : undefined,
      ),
  };
}

export function createZaloBotNotifier(opts: {
  readonly botToken: string;
  readonly chatId: string;
  readonly timeoutMs?: number;
  readonly fetch?: typeof fetch;
}): RfqNotifier {
  const doFetch = opts.fetch ?? fetch;
  return {
    channel: "zalo",
    async notify({ record }) {
      const res = await doFetch(`https://bot-api.zaloplatforms.com/bot${opts.botToken}/sendMessage`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          chat_id: opts.chatId,
          text: formatRfqChatAlert(record).slice(0, 1950),
        }),
        signal: AbortSignal.timeout(opts.timeoutMs ?? 5000),
      });
      if (!res.ok) throw new Error(`zalo answered ${res.status}`);
    },
  };
}

export type RfqNotifyMode = "direct" | "outbox";

/**
 * Notification delivery mode:
 * - "direct" (default): POST /api/rfq dispatches configured notifiers in-process after responding.
 * - "outbox": leaves delivery to the worker reading `outbox_events` (`rfq.created`), preventing
 *   duplicate Telegram/webhook alerts once the outbox consumer is enabled.
 *
 * A misconfiguration must not lose a buyer's alert or break the endpoint, so an unknown value, or
 * "outbox" without DATABASE_URL (no outbox_events row is written), warns and falls back to "direct".
 */
export function notifyModeFromEnv(
  env: Readonly<Record<string, string | undefined>> = process.env,
  warn: (message: string) => void = (m) => console.warn(m),
): RfqNotifyMode {
  const raw = env.RFQ_NOTIFY_MODE?.trim();
  if (!raw) return "direct";
  const mode = raw.toLowerCase();
  if (mode === "direct") return "direct";
  if (mode !== "outbox") {
    warn(`rfq: invalid RFQ_NOTIFY_MODE "${raw}" (expected "direct" or "outbox"); using "direct"`);
    return "direct";
  }
  if (!env.DATABASE_URL?.trim()) {
    warn('rfq: RFQ_NOTIFY_MODE=outbox needs DATABASE_URL; using "direct"');
    return "direct";
  }
  return "outbox";
}

function extractHostSegment(segment: string): string {
  const trimmed = segment.trim();
  if (!trimmed) return "";
  if (trimmed.includes("://")) {
    try {
      return new URL(trimmed).hostname.toLowerCase().replace(/\.+$/, "");
    } catch {
      return "";
    }
  }
  const withoutPort = trimmed.startsWith("[")
    ? trimmed.replace(/\]:\d+$/, "]")
    : trimmed.replace(/:\d+$/, "");
  return withoutPort.toLowerCase().replace(/\.+$/, "");
}

/**
 * True for Vercel preview aliases (`*.vercel.app`) and `preview.*` / `staging.*` hosts
 * so test RFQs on preview deployments never fire into production channels.
 */
export function isPreviewHost(rawHost: string | null | undefined): boolean {
  if (!rawHost) return false;
  for (const part of rawHost.split(",")) {
    const host = extractHostSegment(part);
    if (
      host === "vercel.app" ||
      host.endsWith(".vercel.app") ||
      host.startsWith("preview.") ||
      host.startsWith("staging.")
    ) {
      return true;
    }
  }
  return false;
}

/**
 * True when running in a non-production Vercel environment (`VERCEL_ENV` set to anything other
 * than `"production"`, or a `*.vercel.app` `VERCEL_URL` without `VERCEL_ENV=production`).
 * Vercel sets `VERCEL_URL` to `<deployment>.vercel.app` even in production, so an explicit
 * `VERCEL_ENV=production` is allowed here while `.vercel.app` requests are filtered per request.
 */
export function isPreviewEnv(
  env: Readonly<Record<string, string | undefined>> = process.env,
): boolean {
  const vercelEnv = env.VERCEL_ENV?.trim().toLowerCase();
  if (vercelEnv) return vercelEnv !== "production";
  return isPreviewHost(env.VERCEL_URL) || isPreviewHost(env.VERCEL_BRANCH_URL);
}

export function notifiersFromEnv(
  env: Readonly<Record<string, string | undefined>> = process.env,
  deps: { readonly emailTransport?: EmailTransport; readonly fetch?: typeof fetch } = {},
): RfqNotifier[] {
  // silent here: the route resolves the mode itself and logs the warning once
  const mode = notifyModeFromEnv(env, () => {});
  return mode === "outbox" ? [] : configuredNotifiers(env, deps);
}

/** The bot that sends the buttons must also answer their callbacks, so both read this. */
export function telegramBotToken(
  env: Readonly<Record<string, string | undefined>>,
): string | undefined {
  return env.RFQ_TELEGRAM_BOT_TOKEN?.trim() || env.TELEGRAM_BOT_TOKEN?.trim() || undefined;
}

/**
 * Every configured channel, whatever RFQ_NOTIFY_MODE says; none in a preview environment.
 * The outbox worker uses it with `decisionButtons`.
 */
export function configuredNotifiers(
  env: Readonly<Record<string, string | undefined>>,
  deps: {
    readonly emailTransport?: EmailTransport;
    readonly fetch?: typeof fetch;
    readonly decisionButtons?: boolean;
  } = {},
): RfqNotifier[] {
  if (isPreviewEnv(env)) return [];
  const out: RfqNotifier[] = [];
  const hook = env.RFQ_WEBHOOK_URL?.trim();
  if (hook) {
    out.push(
      createWebhookNotifier({
        url: hook,
        ...(env.RFQ_WEBHOOK_SECRET && { secret: env.RFQ_WEBHOOK_SECRET }),
        ...(deps.fetch && { fetch: deps.fetch }),
      }),
    );
  }
  const from = env.RFQ_EMAIL_FROM?.trim();
  const to = (env.RFQ_EMAIL_TO ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const resendKey = env.RESEND_API_KEY?.trim();
  const transport =
    deps.emailTransport ??
    (resendKey
      ? createResendEmailTransport({ apiKey: resendKey, ...(deps.fetch && { fetch: deps.fetch }) })
      : undefined);
  if (transport && from && to.length > 0) {
    out.push(createEmailNotifier({ transport, from, to }));
  }
  const tgToken = deps.decisionButtons ? telegramBotToken(env) : env.RFQ_TELEGRAM_BOT_TOKEN?.trim();
  const tgChat = env.RFQ_TELEGRAM_CHAT_ID?.trim();
  if (tgToken && tgChat) {
    out.push(
      createTelegramNotifier({
        botToken: tgToken,
        chatId: tgChat,
        ...(deps.decisionButtons && { decisionButtons: true }),
        ...(deps.fetch && { fetch: deps.fetch }),
      }),
    );
  }
  const zlToken = env.RFQ_ZALO_BOT_TOKEN?.trim();
  const zlChat = env.RFQ_ZALO_CHAT_ID?.trim();
  if (zlToken && zlChat) {
    out.push(
      createZaloBotNotifier({
        botToken: zlToken,
        chatId: zlChat,
        ...(deps.fetch && { fetch: deps.fetch }),
      }),
    );
  }
  return out;
}
