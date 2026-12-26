/**
 * The POST /api/telegram/webhook request handler: approve/reject buttons on RFQ messages.
 *
 * 200 handled, refused or ignored (Telegram redelivers on any other status)
 * 400 not a Telegram update · 401 wrong secret token · 413 body too large
 * 500 the decision could not be recorded; Telegram will redeliver it
 */
import { createHash, timingSafeEqual } from "node:crypto";
import type { QuoteLineMismatchV1 } from "../../../contracts/draft-quote";
import type { Decision, DecisionOutcome } from "./decision";
import { isRfqReference } from "./reference";

export const SECRET_HEADER = "x-telegram-bot-api-secret-token";
const MAX_BODY_BYTES = 64 * 1024;
/** Telegram refuses a longer answerCallbackQuery text. */
const MAX_ANSWER_LENGTH = 200;

export interface TelegramReplier {
  /** Shows a short text to the person who pressed the button. */
  answer(callbackQueryId: string, text: string): Promise<void>;
  removeButtons(chatId: number, messageId: number): Promise<void>;
}

export interface TelegramWebhookDeps {
  readonly secret: string;
  /** Empty means nobody. */
  readonly allowedUserIds: ReadonlySet<string>;
  readonly allowedChatIds: ReadonlySet<string>;
  readonly decide: (decision: Decision) => Promise<DecisionOutcome>;
  readonly replier?: TelegramReplier;
  readonly schedule?: (task: () => Promise<void>) => void;
  readonly now?: () => Date;
  readonly log?: (message: string, detail?: unknown) => void;
}

type OutcomeCode = Extract<DecisionOutcome, string> | Exclude<DecisionOutcome, string>["result"];

const REPLIES: Record<Exclude<OutcomeCode, "duplicate_update">, string> = {
  approved: "Đã duyệt, đã tạo đơn nháp.",
  rejected: "Đã từ chối RFQ.",
  not_found: "Không tìm thấy RFQ này.",
  not_quoted: "Chưa duyệt được: RFQ chưa có báo giá nháp.",
  stale_quote: "Không xử lý: nút này không thuộc phiên bản báo giá hiện tại. Hãy dùng tin báo giá mới nhất.",
  already_approved: "RFQ này đã được duyệt trước đó.",
  already_rejected: "RFQ này đã bị từ chối trước đó.",
  items_mismatch: "Chưa duyệt, báo giá lệch SKU/số lượng so với RFQ:",
  items_unreadable:
    "Chưa duyệt: không đối chiếu được SKU/số lượng vì dữ liệu mặt hàng của RFQ hoặc báo giá bị trống hay hỏng.",
};

function describeMismatch(m: QuoteLineMismatchV1): string {
  const sku = m.sku.length > 40 ? `${m.sku.slice(0, 39)}…` : m.sku;
  if (m.code === "MISSING_SKU") return `thiếu ${sku} (RFQ ${m.requestedQuantity})`;
  if (m.code === "UNEXPECTED_SKU") return `thừa ${sku} (báo giá ${m.quotedQuantity})`;
  return `${sku} RFQ ${m.requestedQuantity}, báo giá ${m.quotedQuantity}`;
}

/** Names as many differing SKUs as fit in one answer and counts the rest. */
export function mismatchReply(
  rfqCode: string,
  mismatches: readonly QuoteLineMismatchV1[],
): string {
  const parts = mismatches.map(describeMismatch);
  const render = (shown: number) => {
    const rest = parts.length - shown;
    const listed = [...parts.slice(0, shown), ...(rest > 0 ? [`và ${rest} SKU khác`] : [])];
    return `${rfqCode}: ${REPLIES.items_mismatch} ${listed.join("; ")}.`;
  };
  let shown = parts.length;
  while (shown > 1 && render(shown).length > MAX_ANSWER_LENGTH) shown--;
  return render(shown);
}

/** Outcomes after which the buttons of the pressed message have no further use. */
const BUTTONS_DONE: ReadonlySet<OutcomeCode> = new Set([
  "approved",
  "rejected",
  "already_approved",
  "already_rejected",
  "stale_quote",
]);

export function parseIdList(raw: string | undefined): Set<string> {
  return new Set(
    (raw ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter((s) => /^-?\d+$/.test(s)),
  );
}

/** `approve:<rfqCode>:<version>`; the version is optional here and checked by decideRfq. */
export function parseCallbackData(
  data: unknown,
): Pick<Decision, "action" | "rfqCode" | "quoteVersion"> | undefined {
  if (typeof data !== "string") return undefined;
  const [action, rfqCode, version, ...rest] = data.split(":");
  if ((action !== "approve" && action !== "reject") || rest.length > 0) return undefined;
  if (!isRfqReference(rfqCode)) return undefined;
  if (version === undefined) return { action, rfqCode };
  return /^[1-9]\d{0,8}$/.test(version)
    ? { action, rfqCode, quoteVersion: Number(version) }
    : undefined;
}

// hashing first gives both sides the same length, which timingSafeEqual requires
function sameSecret(given: string | null, expected: string): boolean {
  if (!given || !expected) return false;
  const digest = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(digest(given), digest(expected));
}

interface CallbackUpdate {
  readonly update_id?: unknown;
  readonly callback_query?: {
    readonly id?: unknown;
    readonly data?: unknown;
    readonly from?: { readonly id?: unknown };
    readonly message?: { readonly message_id?: unknown; readonly chat?: { readonly id?: unknown } };
  };
}

const isId = (v: unknown): v is number => Number.isSafeInteger(v);

function reply(status: number, result: string): Response {
  return Response.json(
    { ok: status === 200, result },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export function createTelegramWebhookHandler(
  deps: TelegramWebhookDeps,
): (request: Request) => Promise<Response> {
  const now = deps.now ?? (() => new Date());
  const schedule = deps.schedule ?? ((task) => void task());
  const log = deps.log ?? ((m, d) => console.error(m, d));

  /** Feedback only: the decision stands even when Telegram cannot be reached. */
  function respondInChat(run: (replier: TelegramReplier) => Promise<unknown>[]): void {
    const { replier } = deps;
    if (!replier) return;
    schedule(async () => {
      for (const r of await Promise.allSettled(run(replier))) {
        if (r.status === "rejected") {
          log("telegram: reply failed", r.reason instanceof Error ? r.reason.message : "unknown");
        }
      }
    });
  }

  return async function handle(request) {
    if (!sameSecret(request.headers.get(SECRET_HEADER), deps.secret)) {
      return reply(401, "unauthorized");
    }
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) return reply(413, "too_large");
    let update: CallbackUpdate | null;
    try {
      update = JSON.parse(raw) as CallbackUpdate | null;
    } catch {
      return reply(400, "invalid_json");
    }
    if (!isId(update?.update_id)) return reply(400, "invalid_update");

    const query = update.callback_query;
    if (!query) return reply(200, "ignored");
    const queryId = typeof query.id === "string" ? query.id : "";
    const userId = query.from?.id;
    const chatId = query.message?.chat?.id;
    const messageId = query.message?.message_id;

    if (
      !isId(userId) ||
      !isId(chatId) ||
      !deps.allowedUserIds.has(String(userId)) ||
      !deps.allowedChatIds.has(String(chatId))
    ) {
      log("telegram: refused a callback outside the whitelist", { userId, chatId });
      respondInChat((r) => [r.answer(queryId, "Bạn không có quyền duyệt RFQ.")]);
      return reply(200, "forbidden");
    }

    const parsed = parseCallbackData(query.data);
    if (!parsed) {
      respondInChat((r) => [r.answer(queryId, "Nút không hợp lệ.")]);
      return reply(200, "ignored");
    }

    let outcome: DecisionOutcome;
    try {
      outcome = await deps.decide({
        updateId: update.update_id,
        userId,
        chatId,
        ...parsed,
        at: now(),
      });
    } catch (e) {
      log(`telegram: could not ${parsed.action} ${parsed.rfqCode}`, e);
      return reply(500, "error");
    }

    const code = typeof outcome === "string" ? outcome : outcome.result;
    if (typeof outcome !== "string") {
      // the answer in the chat may be cut short, so the log keeps all of it
      log(`telegram: refused to approve ${parsed.rfqCode}`, outcome);
    }
    if (code !== "duplicate_update") {
      const text =
        typeof outcome !== "string" && outcome.result === "items_mismatch"
          ? mismatchReply(parsed.rfqCode, outcome.mismatches)
          : `${parsed.rfqCode}: ${REPLIES[code]}`;
      respondInChat((r) => [
        r.answer(queryId, text),
        ...(BUTTONS_DONE.has(code) && isId(messageId) ? [r.removeButtons(chatId, messageId)] : []),
      ]);
    }
    return reply(200, code);
  };
}

export function createTelegramReplier(opts: {
  readonly botToken: string;
  readonly timeoutMs?: number;
  readonly fetch?: typeof fetch;
}): TelegramReplier {
  const doFetch = opts.fetch ?? fetch;
  async function call(method: string, body: unknown): Promise<void> {
    let res: Response;
    try {
      res = await doFetch(`https://api.telegram.org/bot${opts.botToken}/${method}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(opts.timeoutMs ?? 5000),
      });
    } catch {
      // the original error may quote the URL, which contains the bot token
      throw new Error(`telegram ${method} could not be reached`);
    }
    if (!res.ok) throw new Error(`telegram ${method} answered ${res.status}`);
  }
  return {
    answer: (id, text) =>
      call("answerCallbackQuery", { callback_query_id: id, text, show_alert: true }),
    removeButtons: (chatId, messageId) =>
      call("editMessageReplyMarkup", {
        chat_id: chatId,
        message_id: messageId,
        reply_markup: { inline_keyboard: [] },
      }),
  };
}
