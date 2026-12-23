/**
 * Notification adapters for submitted RFQs. Each channel implements RfqNotifier;
 * dispatch() runs them all and never throws, so one failing channel cannot block another.
 *
 * Email needs an EmailTransport (SMTP, SES, Resend …) supplied by the caller; none is bundled.
 * The webhook adapter posts JSON signed with HMAC-SHA256 when a secret is set.
 */
import { createHmac } from "node:crypto";
import type { RfqRecord } from "./store";

export interface RfqSubmittedEvent {
  readonly type: "rfq.submitted";
  readonly record: RfqRecord;
}

export interface RfqNotifier {
  /** Short label for logs, e.g. "email" or "webhook". */
  readonly channel: string;
  notify(event: RfqSubmittedEvent): Promise<void>;
}

export type NotifyOutcome =
  | { readonly channel: string; readonly ok: true }
  | { readonly channel: string; readonly ok: false; readonly error: string };

export async function dispatch(notifiers: readonly RfqNotifier[], event: RfqSubmittedEvent): Promise<NotifyOutcome[]> {
  const settled = await Promise.allSettled(notifiers.map((n) => n.notify(event)));
  return settled.map((s, i) => {
    const channel = notifiers[i]?.channel ?? "unknown";
    return s.status === "fulfilled"
      ? { channel, ok: true as const }
      : { channel, ok: false as const, error: s.reason instanceof Error ? s.reason.message : String(s.reason) };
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
const usd = (cents: number) =>
  `USD ${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** Plain-text summary for the sales inbox. Subject is forced to one line (no header injection). */
export function formatRfqEmail(record: RfqRecord): { subject: string; text: string } {
  const { input: r, quote: q } = record;
  const s = r.shipping;
  const subject = oneLine(`[${record.reference}] RFQ from ${r.companyName} (${r.destinationCountry}, ${s.incoterm})`);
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
    "Lines:",
    ...q.lines.map(
      (l) => `- ${l.sku}${l.size ? ` / ${l.size}` : ""}${l.color ? ` / ${l.color}` : ""}: ${l.quantity} × ${usd(l.unitPriceCents)}`,
    ),
    "",
    `Indicative total (list price): ${usd(q.indicativeTotalCents)}`,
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
      await opts.transport.send({ from: opts.from, to: opts.to, replyTo: record.input.email, subject, text });
    },
  };
}

// ---------------------------------------------------------------- webhook

export const SIGNATURE_HEADER = "x-rfq-signature";
export const TIMESTAMP_HEADER = "x-rfq-timestamp";

/** Signs `${timestamp}.${body}` so a receiver can reject replays. */
export function signWebhook(secret: string, timestamp: string, body: string): string {
  return `sha256=${createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex")}`;
}

export function createWebhookNotifier(opts: {
  readonly url: string;
  readonly secret?: string;
  readonly timeoutMs?: number;
  readonly fetch?: typeof fetch;
  readonly now?: () => Date;
}): RfqNotifier {
  const url = new URL(opts.url);
  const local = url.hostname === "localhost" || url.hostname === "127.0.0.1" || url.hostname === "[::1]";
  if (url.protocol !== "https:" && !(local && url.protocol === "http:")) {
    throw new Error("webhook URL must use https (http is allowed only for localhost)");
  }
  const doFetch = opts.fetch ?? fetch;
  const now = opts.now ?? (() => new Date());
  return {
    channel: "webhook",
    async notify(event) {
      const body = JSON.stringify(event);
      const timestamp = String(Math.floor(now().getTime() / 1000));
      const headers: Record<string, string> = { "content-type": "application/json", [TIMESTAMP_HEADER]: timestamp };
      if (opts.secret) headers[SIGNATURE_HEADER] = signWebhook(opts.secret, timestamp, body);
      const res = await doFetch(url, {
        method: "POST",
        headers,
        body,
        signal: AbortSignal.timeout(opts.timeoutMs ?? 5000),
        redirect: "error",
      });
      if (!res.ok) throw new Error(`webhook answered ${res.status}`);
    },
  };
}

// ---------------------------------------------------------------- configuration

/**
 * RFQ_WEBHOOK_URL (+ optional RFQ_WEBHOOK_SECRET) enables the webhook.
 * Email is enabled only when a transport is passed in, with RFQ_EMAIL_FROM and RFQ_EMAIL_TO (comma-separated).
 */
export function notifiersFromEnv(
  env: Readonly<Record<string, string | undefined>> = process.env,
  deps: { readonly emailTransport?: EmailTransport; readonly fetch?: typeof fetch } = {},
): RfqNotifier[] {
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
  const to = (env.RFQ_EMAIL_TO ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (deps.emailTransport && from && to.length > 0) out.push(createEmailNotifier({ transport: deps.emailTransport, from, to }));
  return out;
}
