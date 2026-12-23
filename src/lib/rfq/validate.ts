/**
 * Strict parsing of an RFQ request body. Accepts `unknown`, returns typed data or field errors.
 * Unknown fields are rejected so typos never pass silently.
 */
import { isCountryCode } from "@/data/countries";
import { findSku } from "@/data/ppe-schema";
import { totalsBySku, validateLineQuantity, validateMoq } from "./pricing";
import { parseShipping, type ShippingTerms } from "./shipping";

export const LIMITS = {
  companyName: { min: 2, max: 200 },
  contactName: { max: 120 },
  email: { max: 254 },
  notes: { max: 2000 },
  lines: { min: 1, max: 50 },
} as const;

export interface RfqLineInput {
  readonly sku: string;
  readonly quantity: number;
  readonly size?: string;
  readonly color?: string;
}

export interface RfqInput {
  readonly companyName: string;
  readonly contactName?: string;
  readonly email: string;
  /** ISO 3166-1 alpha-2, upper case. */
  readonly destinationCountry: string;
  readonly shipping: ShippingTerms;
  readonly lines: readonly RfqLineInput[];
  readonly notes?: string;
}

export interface FieldError {
  /** JSON path, e.g. "lines[1].quantity". */
  readonly path: string;
  readonly message: string;
}

export type ParseResult =
  | { readonly ok: true; readonly value: RfqInput }
  | { readonly ok: false; readonly errors: readonly FieldError[] };

const TOP_KEYS = new Set([
  "companyName",
  "contactName",
  "email",
  "destinationCountry",
  "incoterm",
  "destinationPort",
  "certificates",
  "lines",
  "notes",
]);
const LINE_KEYS = new Set(["sku", "quantity", "size", "color"]);
const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/;

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/** Removes HTML tags and control characters, collapses whitespace runs inside a line. */
export function cleanText(s: string): string {
  return s
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[ \t]+/g, " ")
    .trim();
}

function text(
  obj: Record<string, unknown>,
  key: string,
  errors: FieldError[],
  opts: { required: boolean; min?: number; max: number; singleLine?: boolean },
): string | undefined {
  const raw = obj[key];
  if (raw === undefined || raw === null || raw === "") {
    if (opts.required) errors.push({ path: key, message: "Required." });
    return undefined;
  }
  if (typeof raw !== "string") {
    errors.push({ path: key, message: "Must be text." });
    return undefined;
  }
  const cleaned = cleanText(raw);
  const v = opts.singleLine ? cleaned.replace(/\s*[\r\n]+\s*/g, " ") : cleaned;
  if (opts.min !== undefined && v.length < opts.min) errors.push({ path: key, message: `Must be at least ${opts.min} characters.` });
  else if (v.length > opts.max) errors.push({ path: key, message: `Must be at most ${opts.max} characters.` });
  else if (opts.required && v.length === 0) errors.push({ path: key, message: "Required." });
  return v.length > 0 ? v : undefined;
}

function parseLine(raw: unknown, i: number, errors: FieldError[]): RfqLineInput | undefined {
  const at = `lines[${i}]`;
  if (!isRecord(raw)) {
    errors.push({ path: at, message: "Must be an object." });
    return undefined;
  }
  for (const k of Object.keys(raw)) if (!LINE_KEYS.has(k)) errors.push({ path: `${at}.${k}`, message: "Unknown field." });

  const before = errors.length;
  const skuCode = typeof raw.sku === "string" ? raw.sku.trim() : "";
  const p = skuCode ? findSku(skuCode) : undefined;
  if (!p) errors.push({ path: `${at}.sku`, message: skuCode ? `Unknown SKU "${skuCode.slice(0, 40)}".` : "Required." });

  const q = raw.quantity;
  if (typeof q !== "number" || !Number.isFinite(q)) {
    errors.push({ path: `${at}.quantity`, message: "Must be a number." });
  } else if (p) {
    for (const issue of validateLineQuantity(p, q)) errors.push({ path: `${at}.quantity`, message: issue.message });
  }

  const pick = (key: "size" | "color", allowed: readonly string[]): string | undefined => {
    const v = raw[key];
    if (v === undefined || v === null || v === "") {
      if (allowed.length > 1) errors.push({ path: `${at}.${key}`, message: `Required; one of ${allowed.join(", ")}.` });
      return allowed.length === 1 ? allowed[0] : undefined;
    }
    if (typeof v !== "string" || !allowed.includes(v)) {
      errors.push({ path: `${at}.${key}`, message: `Must be one of ${allowed.join(", ")}.` });
      return undefined;
    }
    return v;
  };
  const size = p ? pick("size", p.sizes) : undefined;
  const color = p ? pick("color", p.colors) : undefined;

  if (errors.length > before || !p || typeof q !== "number") return undefined;
  return { sku: p.sku, quantity: q, ...(size !== undefined && { size }), ...(color !== undefined && { color }) };
}

export function parseRfq(body: unknown): ParseResult {
  const errors: FieldError[] = [];
  if (!isRecord(body)) return { ok: false, errors: [{ path: "", message: "Body must be a JSON object." }] };
  for (const k of Object.keys(body)) if (!TOP_KEYS.has(k)) errors.push({ path: k, message: "Unknown field." });

  const companyName = text(body, "companyName", errors, { required: true, singleLine: true, ...LIMITS.companyName });
  const contactName = text(body, "contactName", errors, { required: false, singleLine: true, ...LIMITS.contactName });
  const notes = text(body, "notes", errors, { required: false, ...LIMITS.notes });

  const emailRaw = text(body, "email", errors, { required: true, singleLine: true, ...LIMITS.email });
  const email = emailRaw?.toLowerCase();
  if (email !== undefined && !EMAIL.test(email)) errors.push({ path: "email", message: "Must be a valid email address." });

  let destinationCountry: string | undefined;
  const c = body.destinationCountry;
  if (typeof c !== "string" || c.trim() === "") errors.push({ path: "destinationCountry", message: "Required." });
  else if (!isCountryCode(c.trim().toUpperCase())) {
    errors.push({ path: "destinationCountry", message: "Must be an ISO 3166-1 alpha-2 code, e.g. OM, DE, US." });
  } else destinationCountry = c.trim().toUpperCase();

  const shipping = parseShipping(body, destinationCountry, errors);

  const lines: RfqLineInput[] = [];
  if (!Array.isArray(body.lines)) errors.push({ path: "lines", message: "Must be a list of SKU lines." });
  else if (body.lines.length < LIMITS.lines.min) errors.push({ path: "lines", message: "Add at least one SKU line." });
  else if (body.lines.length > LIMITS.lines.max) errors.push({ path: "lines", message: `At most ${LIMITS.lines.max} lines.` });
  else {
    const seen = new Set<string>();
    body.lines.forEach((raw, i) => {
      const line = parseLine(raw, i, errors);
      if (!line) return;
      const key = `${line.sku}|${line.size ?? ""}|${line.color ?? ""}`;
      if (seen.has(key)) errors.push({ path: `lines[${i}]`, message: "Duplicate of an earlier line (same SKU, size and colour)." });
      seen.add(key);
      lines.push(line);
    });
    // MOQ applies to the SKU total across sizes and colours
    if (lines.length === body.lines.length) {
      for (const [code, total] of totalsBySku(lines)) {
        const p = findSku(code);
        if (!p) continue;
        const first = lines.findIndex((l) => l.sku === code);
        for (const issue of validateMoq(p, total)) errors.push({ path: `lines[${first}].quantity`, message: issue.message });
      }
    }
  }

  if (
    errors.length > 0 ||
    companyName === undefined ||
    email === undefined ||
    destinationCountry === undefined ||
    shipping === undefined
  ) {
    return { ok: false, errors };
  }
  return {
    ok: true,
    value: {
      companyName,
      email,
      destinationCountry,
      shipping,
      lines,
      ...(contactName !== undefined && { contactName }),
      ...(notes !== undefined && { notes }),
    },
  };
}
