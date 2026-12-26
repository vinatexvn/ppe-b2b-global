/**
 * POST / PUT /api/internal/rfq/draft-quote — store the next version of `draft_quote`, set
 * `crm_rfqs.status` to `quoted_draft` and emit `quote.drafted` for approval on Telegram.
 * Body, checks and status codes: see src/lib/rfq/draft-quote.ts and contracts/draft-quote.ts.
 *
 * Authentication:
 *   Authorization: Bearer <INTERNAL_API_SECRET>  (or header x-internal-api-secret)
 *
 * Environment (503 without both):
 *   DATABASE_URL          PostgreSQL holding crm_rfqs
 *   INTERNAL_API_SECRET   shared internal secret across web B2B, FastAPI, n8n and worker
 */
import { createPgPool } from "@/lib/rfq/db";
import { createDraftQuoteHandler, saveDraftQuote } from "@/lib/rfq/draft-quote";

let handler: ((request: Request) => Promise<Response>) | undefined;

export async function POST(request: Request): Promise<Response> {
  // built on first request so environment variables are read at runtime, not at build time
  if (!handler) {
    const databaseUrl = process.env.DATABASE_URL?.trim();
    const secret = process.env.INTERNAL_API_SECRET?.trim();
    if (!databaseUrl || !secret) {
      console.error("rfq: draft-quote endpoint needs DATABASE_URL and INTERNAL_API_SECRET");
      return Response.json(
        { ok: false, error: "not_configured" },
        { status: 503, headers: { "Cache-Control": "no-store" } },
      );
    }
    const pool = createPgPool(databaseUrl);
    handler = createDraftQuoteHandler({
      secret,
      save: (input) => saveDraftQuote(pool, input),
    });
  }
  return handler(request);
}

export const PUT = POST;
