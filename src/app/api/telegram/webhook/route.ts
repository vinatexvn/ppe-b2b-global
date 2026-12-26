/**
 * POST /api/telegram/webhook — approve/reject buttons on RFQ messages.
 * Behaviour and status codes: see createTelegramWebhookHandler in src/lib/rfq/telegram-callback.ts.
 *
 * Environment (503 without the first two):
 *   DATABASE_URL               PostgreSQL holding the RFQs
 *   TELEGRAM_WEBHOOK_SECRET    the secret_token given to Telegram's setWebhook
 *   TELEGRAM_ALLOWED_USER_IDS  comma-separated; empty refuses everyone
 *   TELEGRAM_ALLOWED_CHAT_IDS  comma-separated; empty refuses every chat
 *   RFQ_TELEGRAM_BOT_TOKEN     bot that sent the buttons (default TELEGRAM_BOT_TOKEN)
 */
import { after } from "next/server";
import { createPgPool } from "@/lib/rfq/db";
import { decideRfq } from "@/lib/rfq/decision";
import { telegramBotToken } from "@/lib/rfq/notify";
import {
  createTelegramReplier,
  createTelegramWebhookHandler,
  parseIdList,
} from "@/lib/rfq/telegram-callback";

let handler: ((request: Request) => Promise<Response>) | undefined;

export async function POST(request: Request): Promise<Response> {
  // built on first request so environment variables are read at runtime, not at build time
  if (!handler) {
    const databaseUrl = process.env.DATABASE_URL?.trim();
    const secret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim();
    if (!databaseUrl || !secret) {
      console.error("telegram: webhook needs DATABASE_URL and TELEGRAM_WEBHOOK_SECRET");
      return Response.json({ ok: false, result: "not_configured" }, { status: 503 });
    }
    const pool = createPgPool(databaseUrl);
    const botToken = telegramBotToken(process.env);
    handler = createTelegramWebhookHandler({
      secret,
      allowedUserIds: parseIdList(process.env.TELEGRAM_ALLOWED_USER_IDS),
      allowedChatIds: parseIdList(process.env.TELEGRAM_ALLOWED_CHAT_IDS),
      decide: (decision) => decideRfq(pool, decision),
      ...(botToken && { replier: createTelegramReplier({ botToken }) }),
      schedule: (task) => after(task),
    });
  }
  return handler(request);
}
