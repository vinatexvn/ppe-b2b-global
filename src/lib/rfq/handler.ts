/**
 * The POST /api/rfq request handler, built from injected dependencies so it can be unit-tested
 * without the file system, the network or Next.js request scope.
 *
 * 201 { reference, receivedAt, destinationCountry, shipping, lines, skus, totalUnits, note }
 * 400 body is not JSON · 413 body too large · 415 not application/json · 422 validation errors
 * 503 the RFQ could not be recorded (nothing was accepted; the buyer should retry)
 */
import { findSku } from "@/data/ppe-schema";
import { dispatch, type RfqNotifier } from "./notify";
import { priceOrder } from "./pricing";
import { generateRfqReference } from "./reference";
import type { RfqRecord, RfqStore } from "./store";
import { parseRfq, type FieldError } from "./validate";

export const MAX_BODY_BYTES = 32 * 1024;

export const NOTE =
  "Your RFQ has been logged for offline quotation by the VINATEX VN (VTGS) B2B export desk. Binding terms on your requested Incoterm (FOB, CIF or DDP), loading at Cat Lai Port, Ho Chi Minh City (VNCLI), will be sent within 24 business hours.";

export interface RfqRateLimiter {
  allow(clientKey: string, nowMs: number): boolean;
}

export function createSlidingWindowLimiter(opts: {
  readonly maxRequests: number;
  readonly windowMs: number;
}): RfqRateLimiter {
  const hits = new Map<string, number[]>();
  return {
    allow(clientKey, nowMs) {
      const cutoff = nowMs - opts.windowMs;
      const prev = (hits.get(clientKey) ?? []).filter((t) => t > cutoff);
      if (prev.length >= opts.maxRequests) {
        hits.set(clientKey, prev);
        return false;
      }
      prev.push(nowMs);
      hits.set(clientKey, prev);
      if (hits.size > 2000) {
        for (const [k, ts] of hits) {
          if (ts.every((t) => t <= cutoff)) hits.delete(k);
        }
      }
      return true;
    },
  };
}

export interface RfqHandlerDeps {
  readonly store: RfqStore;
  readonly notifiers?: readonly RfqNotifier[];
  readonly rateLimiter?: RfqRateLimiter;
  readonly now?: () => Date;
  readonly newReference?: (now: Date) => string;
  readonly schedule?: (task: () => Promise<void>) => void;
  readonly log?: (message: string, detail?: unknown) => void;
}

const NO_STORE = { "Cache-Control": "no-store" } as const;

function error(status: number, message: string, errors?: readonly FieldError[]): Response {
  return Response.json({ error: message, ...(errors && { errors }) }, { status, headers: NO_STORE });
}

export function createRfqHandler(deps: RfqHandlerDeps): (request: Request) => Promise<Response> {
  const now = deps.now ?? (() => new Date());
  const newReference = deps.newReference ?? ((d: Date) => generateRfqReference(d));
  const schedule = deps.schedule ?? ((task) => void task());
  const log = deps.log ?? ((m, d) => console.error(m, d));
  const notifiers = deps.notifiers ?? [];

  return async function handle(request) {
    if (deps.rateLimiter) {
      const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
      const clientKey = forwarded || request.headers.get("x-real-ip")?.trim() || "local";
      if (!deps.rateLimiter.allow(clientKey, now().getTime())) {
        return Response.json(
          { error: "Too many RFQ submissions from this network. Please retry in a few minutes." },
          { status: 429, headers: { ...NO_STORE, "Retry-After": "60" } },
        );
      }
    }

    const type = request.headers.get("content-type") ?? "";
    if (!type.toLowerCase().startsWith("application/json")) {
      return error(415, "Content-Type must be application/json.");
    }

    const declared = Number(request.headers.get("content-length") ?? "0");
    if (declared > MAX_BODY_BYTES) return error(413, "Request body is too large.");
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
      return error(413, "Request body is too large.");
    }

    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return error(400, "Request body is not valid JSON.");
    }

    const parsed = parseRfq(body);
    if (!parsed.ok) return error(422, "The request has errors.", parsed.errors);

    const validated = priceOrder(parsed.value.lines, findSku);
    if (!validated.ok) {
      return error(
        422,
        "The request has errors.",
        validated.issues.map((i) => ({ path: "lines", message: i.message })),
      );
    }

    const received = now();
    const record: RfqRecord = {
      schemaVersion: 1,
      reference: newReference(received),
      receivedAt: received.toISOString(),
      input: parsed.value,
      summary: {
        pricingMode: "offline_quote",
        lines: validated.lines,
        skus: validated.skus,
        totalUnits: validated.totalUnits,
      },
    };

    try {
      await deps.store.append(record);
    } catch (e) {
      log("rfq: could not record submission", e);
      return error(503, "We could not record your request. Please try again in a few minutes.");
    }

    if (notifiers.length > 0) {
      schedule(async () => {
        const outcomes = await dispatch(notifiers, { type: "rfq.submitted", record });
        for (const o of outcomes) {
          if (!o.ok) log(`rfq: ${o.channel} notification failed for ${record.reference}`, o.error);
        }
      });
    }

    return Response.json(
      {
        reference: record.reference,
        receivedAt: record.receivedAt,
        destinationCountry: record.input.destinationCountry,
        shipping: record.input.shipping,
        lines: record.summary.lines,
        skus: record.summary.skus,
        totalUnits: record.summary.totalUnits,
        note: NOTE,
      },
      { status: 201, headers: NO_STORE },
    );
  };
}
