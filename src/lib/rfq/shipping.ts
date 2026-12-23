/**
 * Shipping terms of an RFQ: Incoterm, destination port and certificate requests (CO / CQ).
 * Pure functions; errors are pushed into the caller's list with JSON paths.
 */
import type { FieldError } from "./validate";

export const INCOTERMS = ["FOB", "CIF", "DDP"] as const;
export type Incoterm = (typeof INCOTERMS)[number];

/** Every shipment is loaded at Cat Lai Port, Ho Chi Minh City (UN/LOCODE VNCLI). */
export const PORT_OF_LOADING = "VNCLI";

/** Incoterms where the buyer must name a destination port. Under FOB it is optional. */
const PORT_REQUIRED: ReadonlySet<Incoterm> = new Set<Incoterm>(["CIF", "DDP"]);

export const CERTIFICATES = ["CO", "CQ"] as const;
/** CO = certificate of origin, CQ = certificate of quality. */
export type Certificate = (typeof CERTIFICATES)[number];

export interface ShippingTerms {
  readonly incoterm: Incoterm;
  readonly portOfLoading: typeof PORT_OF_LOADING;
  /** UN/LOCODE, 5 characters, e.g. OMSOH. */
  readonly destinationPort?: string;
  readonly certificates: readonly Certificate[];
}

/** UN/LOCODE: 2-letter country + 3 characters from A–Z and 2–9. */
const LOCODE = /^[A-Z]{2}[A-Z2-9]{3}$/;

export function isIncoterm(v: unknown): v is Incoterm {
  return typeof v === "string" && (INCOTERMS as readonly string[]).includes(v);
}

/** "om soh" / "OM-SOH" / "omsoh" → "OMSOH"; undefined if it cannot be a UN/LOCODE. */
export function normaliseLocode(v: string): string | undefined {
  const s = v.replace(/[\s-]/g, "").toUpperCase();
  return LOCODE.test(s) ? s : undefined;
}

export function parseShipping(
  body: Readonly<Record<string, unknown>>,
  destinationCountry: string | undefined,
  errors: FieldError[],
): ShippingTerms | undefined {
  const before = errors.length;

  const rawTerm = typeof body.incoterm === "string" ? body.incoterm.trim().toUpperCase() : body.incoterm;
  let incoterm: Incoterm | undefined;
  if (rawTerm === undefined || rawTerm === null || rawTerm === "") errors.push({ path: "incoterm", message: `Required; one of ${INCOTERMS.join(", ")}.` });
  else if (!isIncoterm(rawTerm)) errors.push({ path: "incoterm", message: `Must be one of ${INCOTERMS.join(", ")}.` });
  else incoterm = rawTerm;

  let destinationPort: string | undefined;
  const rawPort = body.destinationPort;
  if (rawPort === undefined || rawPort === null || rawPort === "") {
    if (incoterm && PORT_REQUIRED.has(incoterm)) errors.push({ path: "destinationPort", message: `Required for ${incoterm}.` });
  } else if (typeof rawPort !== "string" || (destinationPort = normaliseLocode(rawPort)) === undefined) {
    errors.push({ path: "destinationPort", message: "Must be a UN/LOCODE, e.g. OMSOH." });
  } else if (destinationCountry !== undefined && !destinationPort.startsWith(destinationCountry)) {
    errors.push({ path: "destinationPort", message: `Must be a port in ${destinationCountry}.` });
  }

  const certificates: Certificate[] = [];
  const rawCerts = body.certificates;
  if (rawCerts !== undefined && rawCerts !== null) {
    if (!Array.isArray(rawCerts)) errors.push({ path: "certificates", message: `Must be a list of ${CERTIFICATES.join(", ")}.` });
    else
      rawCerts.forEach((c: unknown, i) => {
        const v = typeof c === "string" ? c.trim().toUpperCase() : c;
        if (typeof v !== "string" || !(CERTIFICATES as readonly string[]).includes(v)) {
          errors.push({ path: `certificates[${i}]`, message: `Must be one of ${CERTIFICATES.join(", ")}.` });
        } else if (certificates.includes(v as Certificate)) {
          errors.push({ path: `certificates[${i}]`, message: "Listed twice." });
        } else certificates.push(v as Certificate);
      });
  }

  if (errors.length > before || incoterm === undefined) return undefined;
  return {
    incoterm,
    portOfLoading: PORT_OF_LOADING,
    ...(destinationPort !== undefined && { destinationPort }),
    certificates: CERTIFICATES.filter((c) => certificates.includes(c)),
  };
}
