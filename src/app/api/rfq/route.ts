/**
 * POST /api/rfq — receive a buyer's request for quotation.
 * Behaviour and status codes: see createRfqHandler in src/lib/rfq/handler.ts.
 *
 * Environment:
 *   DATABASE_URL         PostgreSQL; stores the RFQ and its rfq.created outbox event
 *   RFQ_LOG_PATH         JSONL log used only without DATABASE_URL (default data/rfq-submissions.jsonl)
 *   RFQ_NOTIFY_MODE      "direct" (default) pushes in-process; "outbox" leaves delivery to outbox_events worker
 *   RFQ_WEBHOOK_URL      optional webhook, https only (http for localhost)
 *   RFQ_WEBHOOK_SECRET   optional HMAC-SHA256 signing secret for the webhook
 */
import { after } from "next/server";
import { createRfqHandler, createSlidingWindowLimiter } from "@/lib/rfq/handler";
import { isPreviewEnv, notifiersFromEnv, notifyModeFromEnv } from "@/lib/rfq/notify";
import { storeFromEnv } from "@/lib/rfq/store";

let handler: ((request: Request) => Promise<Response>) | undefined;

export async function POST(request: Request): Promise<Response> {
  // built on first request so environment variables are read at runtime, not at build time
  handler ??= createRfqHandler({
    store: storeFromEnv(),
    notifiers: notifiersFromEnv(),
    notifyMode: notifyModeFromEnv(),
    preview: isPreviewEnv(),
    rateLimiter: createSlidingWindowLimiter({ maxRequests: 10, windowMs: 10 * 60 * 1000 }),
    schedule: (task) => after(task),
  });
  return handler(request);
}
