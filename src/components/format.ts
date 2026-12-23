import { COUNTRY_CODES } from "@/data/countries";
import type { PpeCategory, PpeSku, PriceTier, StandardRef, UnitOfMeasure } from "@/data/ppe-schema";
import { tierFor } from "@/lib/rfq/pricing";

export const SITE_BASE_URL = "https://vinatexvn.com";

export const MAX_COMPARE_SKUS = 3;

/**
 * Authoritative export B2B English UI dictionary for EU, US, and Japan procurement buyers.
 * Co-branded ecosystem: VINATEX VN CO., LTD. (VTGS) — Direct Factory & WORKX® — Industrial PPE Brand.
 */
export const UI_COPY = {
  locale: "en",
  brandName: "VINATEX VN",
  brandMark: "VTGS",
  workxBrand: "WORKX®",
  brandLogoUrl: "/images/brand/vtgs-logo.svg",
  brandLogoAlt: "VINATEX VN CO., LTD. (VTGS) — Direct Industrial PPE & Technical Workwear Manufacturer",
  workxLogoUrl: "/images/brand/workx-logo.webp",
  workxLogoDarkUrl: "/images/brand/workx-logo-dark.webp",
  workxLogoAlt: "WORKX® — Industrial Safety Footwear & Technical Workwear by VINATEX VN (VTGS)",
  brandSubline: "VTGS FACTORY × WORKX® PPE · HO CHI MINH CITY, VIETNAM",
  heroEyebrow: "VINATEX VN CO., LTD. (VTGS) · OFFICIAL WORKX® GLOBAL B2B EXPORT PORTAL",
  heroTitle: "ENGINEERED TO PROTECT. TESTED TO WORK WORLDWIDE.",
  heroSubtitle:
    "Direct factory manufacturing by VINATEX VN (VTGS) in Ho Chi Minh City powering the WORKX® range of 149 certified technical workwear, flame-resistant, ESD, and safety footwear SKUs. Cut on CNC V9E tables, hot-air seam-sealed, 100% conveyor needle-detected, and shipped FOB, CIF, or DDP via Cat Lai Port (VNCLI).",
  indicativeDisclaimer:
    "Indicative Ex-Works Ho Chi Minh City USD public list prices, excluding freight, marine insurance, and destination duties. Formal FOB, CIF, or DDP quotations from Cat Lai Port (VNCLI) with C/O (EUR.1, REX, VJEPA, Form B), factory CQ lot reports, and OEM private-label options are issued within 24 business hours.",
  companyLegalName: "VINATEX VN CO., LTD. (VTGS)",
  companyTaxId: "0318920721",
  factoryAddress: "1622/1A3 Do Muoi, KP 22, An Phu Dong Ward, District 12, Ho Chi Minh City, Vietnam",
  exportEmail: "nguyenthanhlong@vinatexvn.com",
  exportHotline: "+84 919 733 663",
  portOfLoading: "Cat Lai Port, Ho Chi Minh City (UN/LOCODE: VNCLI)",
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
    summary: "Free On Board — Container/LCL loaded at Cat Lai Port, Ho Chi Minh City (VNCLI); buyer nominates main carrier.",
    portPlaceholder: "Optional UN/LOCODE, e.g. DEHAM, NLRTM, JPTYO, USLAX",
    requiresNamedPort: false,
  },
  {
    code: "CIF",
    label: "CIF",
    summary: "Cost, Insurance & Freight — Ocean freight and ICC (A) marine cargo insurance quoted to your destination port.",
    portPlaceholder: "Required UN/LOCODE, e.g. DEHAM, NLRTM, JPTYO, USLAX",
    requiresNamedPort: true,
  },
  {
    code: "DDP",
    label: "DDP",
    summary: "Delivered Duty Paid — Landed warehouse delivery including freight, customs brokerage, and import tariffs.",
    portPlaceholder: "Port of entry UN/LOCODE, e.g. DEHAM; specify final warehouse in Notes",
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
      {
        label: "Upper & Toe Architecture",
        value: "Water-repellent full-grain leather or split nubuck · 200 J impact / 15 kN compression toe protection",
      },
      {
        label: "Outsole & Dielectric / HRO",
        value: "Direct-injection dual-density PU/PU or PU/nitrile rubber · SR slip, FO oil & 300 °C HRO / EH options",
      },
      {
        label: "Midsole & Ergonomic Fit",
        value: "Non-metallic anti-perforation midsole · Breathable 3D mesh lining · EU 38–47 multi-shift last",
      },
    ],
  },
  hand_protection: {
    label: "Hand Protection",
    shortLabel: "Gloves",
    badgeClass: "bg-sky-50 text-sky-900 ring-sky-600/25",
    constructionSpecs: [
      {
        label: "Liner Gauge & Cut Yarn",
        value: "13-gauge seamless high-performance polyethylene (HPPE) & glass-fibre engineered cut-resistant knit",
      },
      {
        label: "Palm Dipping Formulation",
        value: "Micro-sandy nitrile foam palm & finger coating for high-friction wet and oiled metal handling",
      },
      {
        label: "Reinforcement & Dexterity",
        value: "Reinforced thumb crotch · Capacitive touchscreen fingertips · Colour-coded overlocked wrist cuff",
      },
    ],
  },
  protective_clothing: {
    label: "Protective Clothing",
    shortLabel: "Workwear",
    badgeClass: "bg-orange-50 text-orange-900 ring-orange-600/25",
    constructionSpecs: [
      {
        label: "VTGS Factory Manufacturing",
        value: "CNC V9E automated cutting (< 1 mm tolerance) · Double-needle felled seams & bar-tacked stress points",
      },
      {
        label: "Technical Fabric Systems",
        value: "Inherent FR & 88/12 arc-flash twill · 300D PU seam-sealed Hi-Vis Oxford · OEKO-TEX® 100 inputs",
      },
      {
        label: "Export Quality Assurance",
        value: "100% conveyor needle-detection screening (Japan export standard) · ISO 2859-1 (AQL 2.5) lot QC",
      },
    ],
  },
  head_protection: {
    label: "Head Protection",
    shortLabel: "Headgear",
    badgeClass: "bg-emerald-50 text-emerald-900 ring-emerald-600/25",
    constructionSpecs: [
      {
        label: "Shell & Dielectric Rating",
        value: "High-density polyethylene (HDPE) non-vented shell · Class E & 440 Vac electrical insulation",
      },
      {
        label: "Suspension & Retention",
        value: "6-point woven textile shock-absorbing cradle · Glove-friendly wheel ratchet (52–63 cm) & chin-strap anchors",
      },
      {
        label: "Modular Accessory Slots",
        value: "Universal 30 mm Euro side slots compatible with clip-on dielectric earmuffs and face visors",
      },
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
    label: "All Standards",
    description: "Display full multi-standard export PPE catalogue",
    matches: () => true,
  },
  {
    id: "EN_ISO_20345",
    label: "EN ISO 20345",
    description: "EU safety footwear 200 J impact, anti-perforation & SR slip resistance",
    matches: (s) => s.body === "EN ISO" && s.code.startsWith("20345"),
  },
  {
    id: "EN_388",
    label: "EN 388",
    description: "EU mechanical hazard & ISO 13997 TDM cut-resistant hand protection",
    matches: (s) => s.body === "EN" && s.code.startsWith("388"),
  },
  {
    id: "ANSI_ISEA",
    label: "ANSI/ISEA",
    description: "US ANSI/ISEA 105 Cut A6, Z89.1 Class E headgear & 107 Hi-Vis apparel",
    matches: (s) => s.body === "ANSI/ISEA",
  },
  {
    id: "EN_ISO_11612",
    label: "EN ISO 11612",
    description: "EU flame-resistant, convective/radiant heat & welding protective garments",
    matches: (s) => s.body === "EN ISO" && (s.code.startsWith("11612") || s.code.startsWith("11611")),
  },
  {
    id: "EN_397",
    label: "EN 397",
    description: "EU industrial safety helmets with 440 Vac & -30 °C cold rating",
    matches: (s) => s.body === "EN" && s.code.startsWith("397"),
  },
  {
    id: "NFPA_ASTM",
    label: "NFPA / ASTM",
    description: "US NFPA 2112 flash-fire, ASTM F1506 arc-flash & ASTM F2413 EH footwear",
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
  "DE",
  "FR",
  "NL",
  "BE",
  "IT",
  "ES",
  "PL",
  "SE",
  "NO",
  "CH",
  "GB",
  "US",
  "CA",
  "JP",
  "KR",
  "AU",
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
