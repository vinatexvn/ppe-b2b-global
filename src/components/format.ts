import { COUNTRY_CODES } from "@/data/countries";
import type { PpeCategory, PpeSku, PriceTier, StandardRef, UnitOfMeasure } from "@/data/ppe-schema";
import { tierFor } from "@/lib/rfq/pricing";

export const SITE_BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ?? "https://workx-ppe.vinatexvn.com";

export const MAX_COMPARE_SKUS = 3;

/**
 * i18n-ready English UI dictionary for the global B2B PPE storefront.
 */
export const UI_COPY = {
  locale: "en",
  brandName: "WORKX®",
  brandSubline: "GLOBAL B2B INDUSTRIAL PPE SUPPLY · VINATEX VN (VTGS)",
  heroEyebrow: "DIRECT MANUFACTURER & EXPORT SUPPLY · USD PUBLIC LIST · FOB / CIF / DDP",
  heroTitle: "Certified Industrial PPE Built for Global Volume Procurement.",
  heroSubtitle:
    "Filter by international safety standards, compare up to 3 SKUs side-by-side, inspect technical datasheets, and submit multi-size RFQs with Incoterms (FOB, CIF, DDP) directly to our export desk.",
  indicativeDisclaimer:
    "Indicative public list prices in USD, excluding freight, insurance, duties and taxes. Formal binding quotations on FOB, CIF or DDP terms from Cat Lai, Ho Chi Minh City (VNCLI) to your destination port are issued within 24 business hours.",
} as const;

export type IncotermCode = "FOB" | "CIF" | "DDP";

export interface IncotermOption {
  readonly code: IncotermCode;
  readonly label: string;
  readonly summary: string;
  readonly portPlaceholder: string;
  readonly requiresNamedPort: boolean;
}

export const INCOTERM_OPTIONS: readonly IncotermOption[] = [
  {
    code: "FOB",
    label: "FOB",
    summary: "Free On Board — Loaded at Cat Lai, Ho Chi Minh City (VNCLI); buyer arranges main ocean/air freight.",
    portPlaceholder: "Optional, e.g. DEHAM (Hamburg), NLRTM (Rotterdam)",
    requiresNamedPort: false,
  },
  {
    code: "CIF",
    label: "CIF",
    summary: "Cost, Insurance & Freight — Sea freight & marine cargo insurance quoted to your named destination port.",
    portPlaceholder: "Required, e.g. DEHAM (Hamburg)",
    requiresNamedPort: true,
  },
  {
    code: "DDP",
    label: "DDP",
    summary: "Delivered Duty Paid — Door-to-warehouse quote including freight, customs clearance & import duties.",
    portPlaceholder: "Port of import, e.g. DEHAM; add the delivery address in Notes",
    requiresNamedPort: true,
  },
];

export interface CategoryMeta {
  readonly label: string;
  readonly shortLabel: string;
  readonly badgeClass: string;
  readonly constructionSpecs: readonly { readonly label: string; readonly value: string }[];
}

export const CATEGORY_META: Record<PpeCategory, CategoryMeta> = {
  safety_footwear: {
    label: "Safety Footwear",
    shortLabel: "Footwear",
    badgeClass: "bg-amber-50 text-amber-900 ring-amber-600/25",
    constructionSpecs: [
      { label: "Upper & Toe Protection", value: "Full-grain leather · 200 J non-metallic composite toe cap" },
      { label: "Outsole & Heat Rating", value: "Dual-density PU / nitrile rubber · 300 °C HRO contact resistance" },
      { label: "Penetration & Slip", value: "Textile anti-perforation midsole · SR slip & FO fuel/oil resistant" },
    ],
  },
  hand_protection: {
    label: "Hand Protection",
    shortLabel: "Gloves",
    badgeClass: "bg-sky-50 text-sky-900 ring-sky-600/25",
    constructionSpecs: [
      { label: "Liner Gauge & Yarn", value: "13-gauge seamless HPPE / glass-fibre engineered cut-resistant knit" },
      { label: "Palm Coating", value: "Micro-sandy nitrile foam palm for wet & oily component grip" },
      { label: "Ergonomics & Ops", value: "Capacitive touchscreen fingertips · Reinforced thumb crotch" },
    ],
  },
  protective_clothing: {
    label: "Protective Clothing",
    shortLabel: "FR Apparel",
    badgeClass: "bg-orange-50 text-orange-900 ring-orange-600/25",
    constructionSpecs: [
      { label: "Fabric & Weight", value: "Inherent-FR modacrylic / cotton twill · 280 gsm pre-shrunk" },
      { label: "Closure & Hardware", value: "Concealed two-way heavy zipper under storm flap · Knee-pad pockets" },
      { label: "Laundering Durability", value: "Sewn with FR aramid thread & FR reflective tape · 75 °C industrial wash" },
    ],
  },
  head_protection: {
    label: "Head Protection",
    shortLabel: "Headgear",
    badgeClass: "bg-emerald-50 text-emerald-900 ring-emerald-600/25",
    constructionSpecs: [
      { label: "Shell & Dielectric Class", value: "High-density polyethylene (HDPE) non-vented electrical shell" },
      { label: "Harness & Fit", value: "6-point woven textile suspension with glove-friendly wheel ratchet" },
      { label: "Accessory Integration", value: "Universal 30 mm Euro-slots for earmuffs & arc/splash visors" },
    ],
  },
};

export type CertFilterId =
  | "ALL"
  | "EN_ISO_20345"
  | "EN_388"
  | "ANSI_ISEA"
  | "EN_ISO_11612"
  | "EN_397"
  | "NFPA_ASTM";

export interface CertFilterOption {
  readonly id: CertFilterId;
  readonly label: string;
  readonly description: string;
  readonly matches: (standard: StandardRef) => boolean;
}

export const CERT_FILTER_OPTIONS: readonly CertFilterOption[] = [
  {
    id: "ALL",
    label: "All Certifications",
    description: "Show full certified B2B catalogue",
    matches: () => true,
  },
  {
    id: "EN_ISO_20345",
    label: "EN ISO 20345",
    description: "Safety footwear impact & penetration protection",
    matches: (s) => s.body === "EN ISO" && s.code.startsWith("20345"),
  },
  {
    id: "EN_388",
    label: "EN 388",
    description: "Mechanical risks & cut-resistance hand protection",
    matches: (s) => s.body === "EN" && s.code.startsWith("388"),
  },
  {
    id: "ANSI_ISEA",
    label: "ANSI/ISEA",
    description: "North American hand (105) & head (Z89.1) standards",
    matches: (s) => s.body === "ANSI/ISEA",
  },
  {
    id: "EN_ISO_11612",
    label: "EN ISO 11612",
    description: "Heat, flame & welding protective garments",
    matches: (s) => s.body === "EN ISO" && (s.code.startsWith("11612") || s.code.startsWith("11611")),
  },
  {
    id: "EN_397",
    label: "EN 397",
    description: "Industrial safety helmets & electrical insulation",
    matches: (s) => s.body === "EN" && s.code.startsWith("397"),
  },
  {
    id: "NFPA_ASTM",
    label: "NFPA / ASTM",
    description: "NFPA 2112 flash-fire & ASTM F2413 footwear standards",
    matches: (s) => s.body === "NFPA" || s.body === "ASTM",
  },
];

export function skuMatchesCertFilter(product: PpeSku, filterId: CertFilterId): boolean {
  if (filterId === "ALL") return true;
  const opt = CERT_FILTER_OPTIONS.find((o) => o.id === filterId);
  if (!opt) return true;
  return product.standards.some((s) => opt.matches(s));
}

/** Formats integer US cents deterministically without floating-point arithmetic. */
export function formatUsdCents(cents: number): string {
  const safe = Math.trunc(cents);
  const sign = safe < 0 ? "-" : "";
  const abs = Math.abs(safe);
  const dollars = Math.floor(abs / 100);
  const rem = abs % 100;
  return `${sign}$${dollars.toLocaleString("en-US")}.${String(rem).padStart(2, "0")}`;
}

/** Formats integer US cents as plain fixed decimal string (e.g. "24.50") for Schema.org JSON-LD. */
export function formatCentsPlainDecimal(cents: number): string {
  const abs = Math.abs(Math.trunc(cents));
  const dollars = Math.floor(abs / 100);
  const rem = abs % 100;
  return `${dollars}.${String(rem).padStart(2, "0")}`;
}

export function formatUom(uom: UnitOfMeasure, quantity: number): string {
  return quantity === 1 ? uom : `${uom}s`;
}

/** Preserves exact StandardRef body, code, and rating strings from src/data/ppe-schema.ts. */
export function formatStandardCode(s: StandardRef): string {
  return `${s.body} ${s.code}`;
}

export function formatStandardFull(s: StandardRef): string {
  return s.rating ? `${s.body} ${s.code} (${s.rating})` : `${s.body} ${s.code}`;
}

/** Delegates starting-tier resolution strictly to tierFor() from src/lib/rfq/pricing.ts. */
export function getStartingPriceTier(product: PpeSku): PriceTier | null {
  if (product.priceVisibility !== "public_list") return null;
  return tierFor(product.priceTiers, product.moq);
}

/** Returns the highest-volume tier for "As low as" display when public_list is enabled. */
export function getBestVolumePriceTier(product: PpeSku): PriceTier | null {
  if (product.priceVisibility !== "public_list" || product.priceTiers.length === 0) return null;
  const last = product.priceTiers[product.priceTiers.length - 1];
  return last ?? null;
}

export interface CountryOption {
  readonly code: string;
  readonly name: string;
  readonly priority: boolean;
}

const PRIORITY_DESTINATIONS = [
  "US",
  "DE",
  "FR",
  "GB",
  "NL",
  "BE",
  "IT",
  "ES",
  "PL",
  "SE",
  "NO",
  "CH",
  "CA",
  "AU",
  "JP",
  "KR",
  "SG",
  "AE",
  "SA",
  "OM",
  "QA",
  "VN",
] as const;

let cachedCountries: readonly CountryOption[] | null = null;

export function getCountryOptions(): readonly CountryOption[] {
  if (cachedCountries !== null) return cachedCountries;
  const display =
    typeof Intl !== "undefined" && typeof Intl.DisplayNames === "function"
      ? new Intl.DisplayNames(["en"], { type: "region" })
      : null;

  const prioritySet = new Set<string>(PRIORITY_DESTINATIONS);
  const priorityList: CountryOption[] = [];
  for (const code of PRIORITY_DESTINATIONS) {
    if (COUNTRY_CODES.has(code)) {
      priorityList.push({
        code,
        name: display?.of(code) ?? code,
        priority: true,
      });
    }
  }

  const restList: CountryOption[] = [];
  for (const code of COUNTRY_CODES) {
    if (!prioritySet.has(code)) {
      restList.push({
        code,
        name: display?.of(code) ?? code,
        priority: false,
      });
    }
  }
  restList.sort((a, b) => a.name.localeCompare(b.name, "en"));

  cachedCountries = [...priorityList, ...restList];
  return cachedCountries;
}
