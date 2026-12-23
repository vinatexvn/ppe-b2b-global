import { COUNTRY_CODES } from "@/data/countries";
import type { PpeCategory, PpeSku, StandardRef, UnitOfMeasure } from "@/data/ppe-schema";

export const SITE_BASE_URL = "https://vinatexvn.com";

export const MAX_COMPARE_SKUS = 3;

/**
 * Authoritative export B2B English UI dictionary for EU, US, and Japan procurement buyers.
 * Co-branded ecosystem: VINATEX VN CO., LTD. (VTGS) — Direct Factory & WORKX® — Industrial PPE Brand.
 * No product prices are displayed publicly; standard MOQ is 300 pcs per SKU.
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
    "Direct factory manufacturing by VINATEX VN (VTGS) in Ho Chi Minh City powering the WORKX® range of 111 studio-certified technical workwear, flame-retardant, Hi-Vis weatherwear, and EN ISO 20345 safety footwear SKUs (MOQ: 300pcs). Cut on CNC V9E tables, hot-air seam-sealed, 100% conveyor needle-detected, and shipped FOB, CIF, or DDP via Cat Lai Port (VNCLI).",
  indicativeDisclaimer:
    "Standard export Minimum Order Quantity is MOQ: 300pcs per SKU (sizes and colourways may be mixed freely within each SKU). Formal B2B quotations under FOB, CIF, or DDP Incoterms from Cat Lai Port (VNCLI) with C/O (EUR.1, REX, VJEPA, Form B), factory CQ lot reports, and private-label OEM options are issued within 24 business hours.",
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
  protective_clothing: {
    label: "Technical Workwear",
    shortLabel: "Workwear",
    badgeClass: "bg-orange-50 text-orange-900 ring-orange-600/25",
    constructionSpecs: [
      {
        label: "VTGS Factory Manufacturing",
        value: "CNC V9E automated cutting (< 1 mm tolerance) · Double-needle felled seams & bar-tacked stress points",
      },
      {
        label: "Technical Fabric Systems",
        value: "TH- heavy industrial khaki twill (195–280 gsm) · 600D Oxford knee reinforcement · OEKO-TEX® 100 inputs",
      },
      {
        label: "Export Quality Assurance",
        value: "100% conveyor needle-detection screening (Japan export standard) · ISO 2859-1 (AQL 2.5) lot QC",
      },
    ],
  },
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
        value: "Direct-injection dual-density PU/PU, Desma tendon, EVA/rubber or HRO nitrile · SR slip, FO oil & 6–10 kV EH options",
      },
      {
        label: "Midsole & Ergonomic Fit",
        value: "Anti-perforation midsole · Breathable 3D mesh or natural leather lining · EU 34–47 multi-shift last",
      },
    ],
  },
  flame_resistant: {
    label: "Flame-Retardant & Arc",
    shortLabel: "FR / Arc",
    badgeClass: "bg-rose-50 text-rose-900 ring-rose-600/25",
    constructionSpecs: [
      {
        label: "FR & Arc-Flash Fabrics",
        value: "210 gsm inherent meta-aramid · 250–280 gsm 88/12 cotton-nylon & inherent FR twill (ATPV 12 cal/cm² CAT-2)",
      },
      {
        label: "Thermal Trim & Hardware",
        value: "Para-aramid sewing thread · Two-way spark-guarded brass zippers · 50 mm FR retroreflective bands",
      },
      {
        label: "Industrial Wash Stability",
        value: "Tested for 75 °C industrial laundry durability · 100% conveyor needle-detected at VTGS Ho Chi Minh City",
      },
    ],
  },
  hi_vis_weatherwear: {
    label: "Hi-Vis & Weatherwear",
    shortLabel: "Hi-Vis / Weather",
    badgeClass: "bg-emerald-50 text-emerald-900 ring-emerald-600/25",
    constructionSpecs: [
      {
        label: "Waterproof & Thermal Shell",
        value: "300D PU-coated fluorescent Oxford + thermal wadding · Stretch-PU & 170T seam-taped waterproof systems",
      },
      {
        label: "Visibility & Seam Integrity",
        value: "Hot-air PU tape seam-sealing · 50 mm EN ISO 20471 Class 2/3 silver & microprismatic retroreflective bands",
      },
      {
        label: "VTGS Export Inspection",
        value: "Automated multi-needle thermal quilting · 100% conveyor needle detection · ISO 2859-1 (AQL 2.5) QC",
      },
    ],
  },
};

export type CertFilterId =
  | "ALL"
  | "EN_ISO_20345"
  | "EN_ISO_11612"
  | "EN_ISO_20471"
  | "EN_343_342"
  | "ANSI_ISEA"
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
    description: "Display full 111-SKU multi-standard export PPE & workwear catalogue",
    matches: () => true,
  },
  {
    id: "EN_ISO_20345",
    label: "EN ISO 20345",
    description: "EU safety footwear 200 J impact, anti-perforation & SR slip resistance",
    matches: (s) => s.body === "EN ISO" && s.code.startsWith("20345"),
  },
  {
    id: "EN_ISO_11612",
    label: "EN ISO 11612",
    description: "EU flame-resistant, convective/radiant heat & welding protective garments",
    matches: (s) =>
      s.body === "EN ISO" &&
      (s.code.startsWith("11612") || s.code.startsWith("11611") || s.code.startsWith("14116")),
  },
  {
    id: "EN_ISO_20471",
    label: "EN ISO 20471",
    description: "EU Class 2 & Class 3 high-visibility daytime fluorescent & retroreflective workwear",
    matches: (s) => s.body === "EN ISO" && s.code.startsWith("20471"),
  },
  {
    id: "EN_343_342",
    label: "EN 343 / 342",
    description: "EU seam-sealed waterproof foul-weather rainwear & sub-zero cold-storage outerwear",
    matches: (s) => s.body === "EN" && (s.code.startsWith("343") || s.code.startsWith("342")),
  },
  {
    id: "ANSI_ISEA",
    label: "ANSI/ISEA",
    description: "US ANSI/ISEA 107 Type R Class 2/3 Hi-Vis outerwear & occupational apparel",
    matches: (s) => s.body === "ANSI/ISEA",
  },
  {
    id: "NFPA_ASTM",
    label: "NFPA / ASTM",
    description: "US NFPA 2112 flash-fire, ASTM F1506 CAT-2 arc-flash & ASTM F2413 EH footwear",
    matches: (s) => s.body === "NFPA" || s.body === "ASTM",
  },
];

export function skuMatchesCertFilter(product: PpeSku, filterId: CertFilterId): boolean {
  if (filterId === "ALL") return true;
  const opt = CERT_FILTER_OPTIONS.find((o) => o.id === filterId);
  if (!opt) return true;
  return product.standards.some((s) => opt.matches(s));
}

export function formatUom(uom: UnitOfMeasure, _quantity?: number): string {
  return uom;
}

/** Preserves exact StandardRef body, code, and rating strings from src/data/ppe-schema.ts. */
export function formatStandardCode(s: StandardRef): string {
  return `${s.body} ${s.code}`;
}

export function formatStandardFull(s: StandardRef): string {
  return s.rating ? `${s.body} ${s.code} (${s.rating})` : `${s.body} ${s.code}`;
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
