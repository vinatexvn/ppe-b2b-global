/**
 * POST /api/rfq — receive a buyer's request for quotation.
 * Behaviour and status codes: see createRfqHandler in src/lib/rfq/handler.ts.
 *
 * Environment:
 *   RFQ_LOG_PATH         JSONL log of submissions (default data/rfq-submissions.jsonl)
 *   RFQ_WEBHOOK_URL      optional webhook, https only (http for localhost)
 *   RFQ_WEBHOOK_SECRET   optional HMAC-SHA256 signing secret for the webhook
 */
import { after } from "next/server";
import { createRfqHandler, createSlidingWindowLimiter } from "@/lib/rfq/handler";
import { notifiersFromEnv } from "@/lib/rfq/notify";
import { createJsonlStore, logPathFromEnv } from "@/lib/rfq/store";

let handler: ((request: Request) => Promise<Response>) | undefined;

export async function POST(request: Request): Promise<Response> {
  // built on first request so environment variables are read at runtime, not at build time
  handler ??= createRfqHandler({
    store: createJsonlStore(logPathFromEnv()),
    notifiers: notifiersFromEnv(),
    rateLimiter: createSlidingWindowLimiter({ maxRequests: 10, windowMs: 10 * 60 * 1000 }),
    schedule: (task) => after(task),
  });
  return handler(request);
}
