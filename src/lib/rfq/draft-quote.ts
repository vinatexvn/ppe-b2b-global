/**
 * Internal API logic to attach `draft_quote` and move `crm_rfqs.status` to `quoted_draft`
 * so the RFQ can be approved from Telegram (`src/lib/rfq/decision.ts`).
 *
 * Authentication: `Authorization: Bearer <INTERNAL_API_SECRET>` or `x-internal-api-secret`.
 *
 * 200 draft quote saved and status set to quoted_draft
 * 400 invalid JSON · 401 missing or wrong INTERNAL_API_SECRET · 404 unknown rfqCode
 * 409 RFQ already approved or rejected · 413 body too large · 415 not application/json
 * 422 payload validation errors · 500 database failure
 */
import { createHash, timingSafeEqual } from "node:crypto";
import { withTransaction, type PgPool } from "./db";
import { isRfqReference } from "./reference";
import type { FieldError } from "./validate";

export const INTERNAL_SECRET_HEADER = "x-internal-api-secret";
export const MAX_DRAFT_QUOTE_BYTES = 64 * 1024;

const NO_STORE = { "Cache-Control": "no-store" } as const;
const ALLOWED_KEYS = new Set(["rfqCode", "draftQuote"]);

export interface DraftQuoteInput {
  readonly rfqCode: string;
  readonly draftQuote: Record<string, unknown>;
  readonly at: Date;
}

export type DraftQuoteOutcome =
  | "quoted_draft"
  | "not_found"
  | "already_approved"
  | "already_rejected";

const LOCK_RFQ = `SELECT id, status FROM crm_rfqs WHERE rfq_code = $1 FOR UPDATE`;

const SET_DRAFT_QUOTE = `UPDATE crm_rfqs
SET draft_quote = $2::jsonb, status = 'quoted_draft', updated_at = $3
WHERE id = $1`;

export function isNonEmptyObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v) && Object.keys(v).length > 0;
}

/** Locks the RFQ row and writes `draft_quote` unless a final decision was already made. */
export function saveDraftQuote(pool: PgPool, input: DraftQuoteInput): Promise<DraftQuoteOutcome> {
  if (!isRfqReference(input.rfqCode)) {
    return Promise.reject(new Error("rfqCode must be a valid RFQ reference"));
  }
  if (!isNonEmptyObject(input.draftQuote)) {
    return Promise.reject(new Error("draftQuote must be a non-empty JSON object"));
  }
  return withTransaction(pool, async (client): Promise<DraftQuoteOutcome> => {
    const rfq = (await client.query(LOCK_RFQ, [input.rfqCode])).rows[0];
    if (!rfq) return "not_found";
    if (rfq.status === "approved") return "already_approved";
    if (rfq.status === "rejected") return "already_rejected";

    await client.query(SET_DRAFT_QUOTE, [rfq.id, JSON.stringify(input.draftQuote), input.at]);
    return "quoted_draft";
  });
}

function sameSecret(given: string | null, expected: string): boolean {
  if (!given || !expected) return false;
  const digest = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(digest(given), digest(expected));
}

function extractInternalSecret(headers: Headers): string | null {
  const direct = headers.get(INTERNAL_SECRET_HEADER)?.trim() || undefined;
  const rawAuth = headers.get("authorization")?.trim();
  let bearer: string | undefined;
  if (rawAuth) {
    const match = /^Bearer\s+(\S+)$/i.exec(rawAuth);
    if (!match?.[1]) return null;
    bearer = match[1];
  }
  if (direct && bearer && !sameSecret(direct, bearer)) return null;
  return direct ?? bearer ?? null;
}

export type ParseDraftQuoteResult =
  | {
      readonly ok: true;
      readonly value: {
        readonly rfqCode: string;
        readonly draftQuote: Record<string, unknown>;
      };
    }
  | { readonly ok: false; readonly errors: readonly FieldError[] };

export function parseDraftQuotePayload(body: unknown): ParseDraftQuoteResult {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { ok: false, errors: [{ path: "", message: "Body must be a JSON object." }] };
  }
  const obj = body as Record<string, unknown>;
  const errors: FieldError[] = [];
  for (const key of Object.keys(obj)) {
    if (!ALLOWED_KEYS.has(key)) errors.push({ path: key, message: "Unknown field." });
  }

  const rawCode = typeof obj.rfqCode === "string" ? obj.rfqCode.trim() : "";
  if (!rawCode) {
    errors.push({ path: "rfqCode", message: "Required." });
  } else if (!isRfqReference(rawCode)) {
    errors.push({ path: "rfqCode", message: "Must be a valid RFQ reference (RFQ-YYYYMMDD-XXXXXXXX)." });
  }

  const draftQuote = obj.draftQuote;
  if (!isNonEmptyObject(draftQuote)) {
    errors.push({ path: "draftQuote", message: "Must be a non-empty JSON object." });
    return { ok: false, errors };
  }

  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, value: { rfqCode: rawCode, draftQuote } };
}

export interface DraftQuoteHandlerDeps {
  readonly secret: string;
  readonly save: (input: DraftQuoteInput) => Promise<DraftQuoteOutcome>;
  readonly now?: () => Date;
  readonly log?: (message: string, detail?: unknown) => void;
}

function jsonReply(status: number, payload: Record<string, unknown>): Response {
  return Response.json(payload, { status, headers: NO_STORE });
}

export function createDraftQuoteHandler(
  deps: DraftQuoteHandlerDeps,
): (request: Request) => Promise<Response> {
  const now = deps.now ?? (() => new Date());
  const log = deps.log ?? ((m, d) => console.error(m, d));

  return async function handle(request) {
    if (!sameSecret(extractInternalSecret(request.headers), deps.secret)) {
      return jsonReply(401, { ok: false, error: "unauthorized" });
    }

    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().startsWith("application/json")) {
      return jsonReply(415, { ok: false, error: "unsupported_media_type" });
    }

    const declared = Number(request.headers.get("content-length") ?? "0");
    if (declared > MAX_DRAFT_QUOTE_BYTES) {
      return jsonReply(413, { ok: false, error: "too_large" });
    }
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > MAX_DRAFT_QUOTE_BYTES) {
      return jsonReply(413, { ok: false, error: "too_large" });
    }

    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return jsonReply(400, { ok: false, error: "invalid_json" });
    }

    const parsed = parseDraftQuotePayload(body);
    if (!parsed.ok) {
      return jsonReply(422, { ok: false, error: "invalid_payload", errors: parsed.errors });
    }

    const { rfqCode, draftQuote } = parsed.value;
    const at = now();
    let outcome: DraftQuoteOutcome;
    try {
      outcome = await deps.save({ rfqCode, draftQuote, at });
    } catch (e) {
      log(`rfq: could not save draft quote for ${rfqCode}`, e);
      return jsonReply(500, { ok: false, error: "database_error" });
    }

    if (outcome === "not_found") {
      return jsonReply(404, { ok: false, result: outcome, rfqCode });
    }
    if (outcome === "already_approved" || outcome === "already_rejected") {
      return jsonReply(409, { ok: false, result: outcome, rfqCode });
    }
    return jsonReply(200, {
      ok: true,
      result: "quoted_draft",
      rfqCode,
      status: "quoted_draft",
      updatedAt: at.toISOString(),
    });
  };
}
