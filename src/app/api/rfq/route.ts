/**
 * POST /api/rfq — receive a buyer's request for quotation.
 *
 * 201 { rfqId, receivedAt, currency, destinationCountry, lines, skus, indicativeTotalCents, note }
 * 400 body is not JSON · 413 body too large · 415 not application/json · 422 validation errors
 *
 * Prices returned are indicative public list prices (ex-works, before freight, duties, taxes);
 * the binding quotation is issued by Sales. Nothing is stored yet: persistence and e-mail
 * notification are still to be added.
 */
import { findSku } from "@/data/ppe-schema";
import { priceOrder } from "@/lib/rfq/pricing";
import { parseRfq } from "@/lib/rfq/validate";

export const MAX_BODY_BYTES = 32 * 1024;

const NOTE =
  "Indicative list prices in USD, ex-works, excluding freight, duties and taxes. Our sales team will send a binding quotation.";

function error(status: number, message: string, errors?: readonly { path: string; message: string }[]): Response {
  return Response.json({ error: message, ...(errors && { errors }) }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request): Promise<Response> {
  const type = request.headers.get("content-type") ?? "";
  if (!type.toLowerCase().startsWith("application/json")) return error(415, "Content-Type must be application/json.");

  const declared = Number(request.headers.get("content-length") ?? "0");
  if (declared > MAX_BODY_BYTES) return error(413, "Request body is too large.");
  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) return error(413, "Request body is too large.");

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return error(400, "Request body is not valid JSON.");
  }

  const parsed = parseRfq(body);
  if (!parsed.ok) return error(422, "The request has errors.", parsed.errors);

  const priced = priceOrder(parsed.value.lines, findSku);
  if (!priced.ok) {
    return error(
      422,
      "The request has errors.",
      priced.issues.map((i) => ({ path: "lines", message: i.message })),
    );
  }

  return Response.json(
    {
      rfqId: crypto.randomUUID(),
      receivedAt: new Date().toISOString(),
      currency: "USD",
      destinationCountry: parsed.value.destinationCountry,
      lines: priced.lines,
      skus: priced.skus,
      indicativeTotalCents: priced.totalCents,
      note: NOTE,
    },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}
