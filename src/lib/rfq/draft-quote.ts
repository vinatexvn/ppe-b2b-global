/**
 * Internal API logic to store a new version of `draft_quote`, move `crm_rfqs.status` to
 * `quoted_draft` and emit `quote.drafted`, whose Telegram message carries the buttons that
 * approve exactly that version (`src/lib/rfq/decision.ts`).
 * Body: { rfqCode, draftQuote: DraftQuoteInputV1 }, see contracts/draft-quote.ts.
 *
 * Authentication: `Authorization: Bearer <INTERNAL_API_SECRET>` or `x-internal-api-secret`.
 *
 * 200 saved; or `unchanged: true` when it repeats the stored quote (no new version or message)
 * 400 invalid JSON · 401 missing or wrong INTERNAL_API_SECRET · 404 unknown rfqCode
 * 409 RFQ already approved or rejected · 413 body too large · 415 not application/json
 * 422 payload validation errors, or `items_mismatch` when SKUs or quantities differ from the RFQ
 *     (docs/specs/003-draft-quote-sku-match.md) · 500 database failure
 */
import { createHash, timingSafeEqual } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import {
  CURRENCY_DECIMALS,
  type DraftQuoteChargeV1,
  type DraftQuoteLineInputV1,
  type DraftQuoteV1,
  type QuoteCurrency,
  type QuoteLineMismatchV1,
} from "../../../contracts/draft-quote";
import {
  QUOTE_DRAFTED,
  type QuoteDraftedEvent,
  type QuoteDraftedPayloadV1,
} from "../../../contracts/quote-drafted";
import { withTransaction, type PgPool } from "./db";
import { storedQuoteVersion } from "./decision";
import { currencyDecimals, parseAmount, parseUnitPrice, priceQuote } from "./pricing";
import { quoteMismatches, storedRfqItems } from "./quote-match";
import { isRfqReference } from "./reference";
import type { FieldError } from "./validate";

export const INTERNAL_SECRET_HEADER = "x-internal-api-secret";
export const MAX_DRAFT_QUOTE_BYTES = 64 * 1024;

const NO_STORE = { "Cache-Control": "no-store" } as const;

/** A validated quote with totals computed here; the version is assigned when it is saved. */
export type PricedQuote = Omit<DraftQuoteV1, "version">;

export interface DraftQuoteInput {
  readonly rfqCode: string;
  readonly draftQuote: PricedQuote;
  readonly at: Date;
}

export type DraftQuoteOutcome =
  | { readonly result: "quoted_draft"; readonly version: number; readonly unchanged: boolean }
  | { readonly result: "items_mismatch"; readonly mismatches: readonly QuoteLineMismatchV1[] }
  | { readonly result: "not_found" | "already_approved" | "already_rejected" };

const LOCK_RFQ = `SELECT id, status, items, draft_quote, company_name, country_code, incoterm
FROM crm_rfqs WHERE rfq_code = $1 FOR UPDATE`;

const SET_DRAFT_QUOTE = `UPDATE crm_rfqs
SET draft_quote = $2::jsonb, status = 'quoted_draft', updated_at = $3
WHERE id = $1`;

const INSERT_EVENT = `INSERT INTO outbox_events (event_type, idempotency_key, payload)
VALUES ($1, $2, $3::jsonb)`;

export function quoteDraftedEvent(payload: QuoteDraftedPayloadV1): QuoteDraftedEvent {
  return {
    event_type: QUOTE_DRAFTED,
    idempotency_key: `${QUOTE_DRAFTED}:${payload.rfqCode}:${payload.quote.version}`,
    payload,
  };
}

/**
 * Stores the next version and its event, unless a final decision was already made or the quote does
 * not cover exactly the SKUs and quantities of the RFQ.
 */
export function saveDraftQuote(pool: PgPool, input: DraftQuoteInput): Promise<DraftQuoteOutcome> {
  const { rfqCode, draftQuote, at } = input;
  return withTransaction(pool, async (client): Promise<DraftQuoteOutcome> => {
    const rfq = (await client.query(LOCK_RFQ, [rfqCode])).rows[0];
    if (!rfq) return { result: "not_found" };
    if (rfq.status === "approved") return { result: "already_approved" };
    if (rfq.status === "rejected") return { result: "already_rejected" };

    const mismatches = quoteMismatches(storedRfqItems(rfq.items), draftQuote.lines);
    if (mismatches.length > 0) return { result: "items_mismatch", mismatches };

    const previous = storedQuoteVersion(rfq.draft_quote);
    if (
      previous !== undefined &&
      rfq.status === "quoted_draft" &&
      isDeepStrictEqual(rfq.draft_quote, { ...draftQuote, version: previous })
    ) {
      // a caller retrying after a lost response must not invalidate the buttons already sent
      return { result: "quoted_draft", version: previous, unchanged: true };
    }

    const quote: DraftQuoteV1 = { ...draftQuote, version: (previous ?? 0) + 1 };
    const event = quoteDraftedEvent({
      schemaVersion: 1,
      rfqCode,
      companyName: String(rfq.company_name),
      destinationCountry: String(rfq.country_code),
      incoterm: rfq.incoterm as QuoteDraftedPayloadV1["incoterm"],
      quote,
      draftedAt: at.toISOString(),
    });
    await client.query(SET_DRAFT_QUOTE, [rfq.id, JSON.stringify(quote), at]);
    await client.query(INSERT_EVENT, [
      event.event_type,
      event.idempotency_key,
      JSON.stringify(event.payload),
    ]);
    return { result: "quoted_draft", version: quote.version, unchanged: false };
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

type Json = Record<string, unknown>;

function isObject(v: unknown): v is Json {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function rejectUnknown(o: Json, allowed: readonly string[], path: string, errors: FieldError[]) {
  for (const key of Object.keys(o)) {
    if (!allowed.includes(key)) errors.push({ path: `${path}${key}`, message: "Unknown field." });
  }
}

/** Single-line text; line breaks could fake lines in the approval message. */
function text(v: unknown, max: number): string | undefined {
  if (typeof v !== "string") return undefined;
  const s = v.trim();
  return s && s.length <= max && !/[\p{Cc}\p{Zl}\p{Zp}]/u.test(s) ? s : undefined;
}

const MAX_LINES = 200;
const MAX_CHARGES = 20;
const MAX_QUANTITY = 100_000_000;

function parseQuote(raw: unknown, errors: FieldError[]): PricedQuote | undefined {
  const at = "draftQuote.";
  if (!isObject(raw)) {
    errors.push({ path: "draftQuote", message: "Must be a JSON object." });
    return undefined;
  }
  const before = errors.length;
  rejectUnknown(raw, ["schemaVersion", "currency", "lines", "charges", "total"], at, errors);
  if (raw.schemaVersion !== 1) errors.push({ path: `${at}schemaVersion`, message: "Must be 1." });

  if (typeof raw.currency !== "string" || !Object.hasOwn(CURRENCY_DECIMALS, raw.currency)) {
    const known = Object.keys(CURRENCY_DECIMALS).join(", ");
    errors.push({ path: `${at}currency`, message: `Must be one of ${known}.` });
    return undefined; // amounts cannot be read without it
  }
  const currency = raw.currency as QuoteCurrency;
  const decimals = currencyDecimals(currency);
  const amountRule = `Must be a decimal string with at most ${decimals} decimals.`;

  const lines: DraftQuoteLineInputV1[] = [];
  if (!Array.isArray(raw.lines) || raw.lines.length === 0 || raw.lines.length > MAX_LINES) {
    errors.push({ path: `${at}lines`, message: `Must have 1 to ${MAX_LINES} lines.` });
  } else {
    raw.lines.forEach((l: unknown, i) => {
      const path = `${at}lines[${i}].`;
      const line = isObject(l) ? l : {};
      rejectUnknown(line, ["sku", "quantity", "unitPrice"], path, errors);
      const sku = text(line.sku, 64);
      const { quantity, unitPrice } = line;
      if (!sku) errors.push({ path: `${path}sku`, message: "Required, up to 64 characters." });
      const quantityOk =
        Number.isInteger(quantity) &&
        (quantity as number) > 0 &&
        (quantity as number) <= MAX_QUANTITY;
      if (!quantityOk) {
        errors.push({ path: `${path}quantity`, message: "Must be a positive whole number." });
      }
      if (!parseUnitPrice(unitPrice)) {
        errors.push({
          path: `${path}unitPrice`,
          message: "Must be a decimal string above 0 with at most 4 decimals.",
        });
      }
      lines.push({
        sku: sku ?? "",
        quantity: quantity as number,
        unitPrice: unitPrice as string,
      });
    });
  }

  const charges: DraftQuoteChargeV1[] = [];
  const rawCharges = raw.charges ?? [];
  if (!Array.isArray(rawCharges) || rawCharges.length > MAX_CHARGES) {
    errors.push({ path: `${at}charges`, message: `Must be a list of up to ${MAX_CHARGES}.` });
  } else {
    rawCharges.forEach((c: unknown, i) => {
      const path = `${at}charges[${i}].`;
      const charge = isObject(c) ? c : {};
      rejectUnknown(charge, ["label", "amount"], path, errors);
      const label = text(charge.label, 80);
      if (!label) errors.push({ path: `${path}label`, message: "Required, up to 80 characters." });
      if (parseAmount(charge.amount, decimals) === undefined) {
        errors.push({ path: `${path}amount`, message: amountRule });
      }
      charges.push({ label: label ?? "", amount: charge.amount as string });
    });
  }

  const total = parseAmount(raw.total, decimals);
  if (total === undefined) errors.push({ path: `${at}total`, message: amountRule });
  if (errors.length > before) return undefined;

  const priced = priceQuote({ currency, lines, charges });
  // not parseAmount: a computed sum may have more digits than a caller may send
  if (total !== BigInt(priced.total.replace(".", ""))) {
    errors.push({
      path: `${at}total`,
      message: `Does not match the lines and charges, which add up to ${priced.total}.`,
    });
    return undefined;
  }
  return { schemaVersion: 1, currency, ...priced };
}

export type ParseDraftQuoteResult =
  | { readonly ok: true; readonly value: Pick<DraftQuoteInput, "rfqCode" | "draftQuote"> }
  | { readonly ok: false; readonly errors: readonly FieldError[] };

export function parseDraftQuotePayload(body: unknown): ParseDraftQuoteResult {
  if (!isObject(body)) {
    return { ok: false, errors: [{ path: "", message: "Body must be a JSON object." }] };
  }
  const errors: FieldError[] = [];
  rejectUnknown(body, ["rfqCode", "draftQuote"], "", errors);
  const rfqCode = typeof body.rfqCode === "string" ? body.rfqCode.trim() : "";
  if (!isRfqReference(rfqCode)) {
    errors.push({ path: "rfqCode", message: "Must be a valid RFQ reference (RFQ-YYYYMMDD-XXXXXXXX)." });
  }
  const draftQuote = parseQuote(body.draftQuote, errors);
  if (errors.length > 0 || !draftQuote) return { ok: false, errors };
  return { ok: true, value: { rfqCode, draftQuote } };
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

    if (outcome.result === "items_mismatch") {
      const { mismatches } = outcome;
      return jsonReply(422, { ok: false, error: "items_mismatch", rfqCode, mismatches });
    }
    if (outcome.result !== "quoted_draft") {
      const status = outcome.result === "not_found" ? 404 : 409;
      return jsonReply(status, { ok: false, result: outcome.result, rfqCode });
    }
    return jsonReply(200, {
      ok: true,
      result: "quoted_draft",
      rfqCode,
      status: "quoted_draft",
      version: outcome.version,
      unchanged: outcome.unchanged,
      currency: draftQuote.currency,
      total: draftQuote.total,
    });
  };
}
