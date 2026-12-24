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
    "Direct factory manufacturing by VINATEX VN (VTGS) in Ho Chi Minh City powering the WORKX® range of 140 studio-certified SKUs across 6 separated PPE categories: Workwear & Uniforms, Industrial Rainwear, Reflective Safety Vests, Working & Safety Gloves, Safety Footwear, and Safety Helmets (MOQ: 300pcs). Shipped FOB, CIF, or DDP via Cat Lai Port (VNCLI).",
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
    label: "Workwear & Uniforms",
    shortLabel: "Workwear",
    badgeClass: "bg-orange-50 text-orange-900 ring-orange-600/25",
    constructionSpecs: [
      {
        label: "VTGS Factory Manufacturing",
        value: "CNC V9E automated cutting (< 1 mm tolerance) · Double-needle felled seams & bar-tacked stress points",
      },
      {
        label: "Technical, FR & Winter Fabrics",
        value: "TH- industrial twill (195–280 gsm) · Inherent Meta-Aramid & 88/12 FR · 300D PU insulated winter shells",
      },
      {
        label: "Export Quality Assurance",
        value: "100% Hashima conveyor needle-detection screening · ISO 2859-1 (AQL 2.5) lot QC",
      },
    ],
  },
  rainwear: {
    label: "Industrial Rainwear",
    shortLabel: "Rainwear",
    badgeClass: "bg-sky-50 text-sky-900 ring-sky-600/25",
    constructionSpecs: [
      {
        label: "100% Waterproof Shell Systems",
        value: "Heavy PVC/Polyester · 170T vented PVC/Polyester · Flexible Stretch-PU knit · Tri-layer FR PVC laminate",
      },
      {
        label: "Seam-Sealing & Welding",
        value: "High-frequency (HF) needle-free heat-welded seams & hot-air PU tape seam-sealing (EN 343 Class 3:1)",
      },
      {
        label: "Storm Protection Ergonomics",
        value: "Double storm-flap closures · Back airflow capes · High-visibility 50 mm retroreflective offshore trims",
      },
    ],
  },
  safety_vests: {
    label: "Reflective Safety Vests",
    shortLabel: "Safety Vests",
    badgeClass: "bg-emerald-50 text-emerald-900 ring-emerald-600/25",
    constructionSpecs: [
      {
        label: "High-Visibility Base Fabrics",
        value: "120 gsm breathable warp-knit polyester · Ventilated birdseye mesh · Heavy 300D Oxford inspector vests",
      },
      {
        label: "Retroreflective Tape Architecture",
        value: "50 mm EN ISO 20471 Class 2 & ANSI/ISEA 107 Type R silver glass-bead and microprismatic PVC tapes",
      },
      {
        label: "Field Engineer Utility",
        value: "Clear PVC ID badge holders · Radio mic loops · Multi-pocket zipper surveyor & quick-release tabard builds",
      },
    ],
  },
  hand_protection: {
    label: "Safety Gloves",
    shortLabel: "Gloves",
    badgeClass: "bg-rose-50 text-rose-900 ring-rose-600/25",
    constructionSpecs: [
      {
        label: "Leather, Welding & Cut Liners",
        value: "Selected split cowhide rigger & 35 cm welding gauntlets · 13-gauge seamless HPPE cut-resistant & nylon liners",
      },
      {
        label: "Precision & Chemical Coatings",
        value: "Oil-grip black nitrile · Low-lint cleanroom white PU · Crinkle natural latex · Double-dipped PVC & rubber",
      },
      {
        label: "Certified Hand Compliance",
        value: "Engineered to EN 388 mechanical/cut, EN 407 thermal/welding, EN ISO 374 chemical & ANSI/ISEA 105 standards",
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
        value: "Water-repellent full-grain leather, nubuck, microfiber or 3D Flyknit · 200 J impact / 15 kN toe protection",
      },
      {
        label: "Outsole & Dielectric / HRO",
        value: "Direct-injection dual-density PU/PU, Desma tendon, EVA/rubber or 300 °C HRO nitrile · 6–10 kV EH options",
      },
      {
        label: "Midsole & Ergonomic Fit",
        value: "1,100 N anti-perforation midsole · Breathable 3D mesh or pigskin lining · EU 34–47 multi-shift last",
      },
    ],
  },
  head_protection: {
    label: "Safety Helmets",
    shortLabel: "Helmets",
    badgeClass: "bg-indigo-50 text-indigo-900 ring-indigo-600/25",
    constructionSpecs: [
      {
        label: "Impact Shell Materials",
        value: "High-density injection-moulded HDPE & ABS industrial shells · Vented airflow, non-vented & full-brim profiles",
      },
      {
        label: "Suspension & Harness Cradle",
        value: "4-point & 6-point shock-absorbing woven textile or LDPE suspension · Adjustable 52–62 cm headband & sweatband",
      },
      {
        label: "Compliance & Branding",
        value: "Engineered to EN 397 / EN 812 & ANSI/ISEA Z89.1 · Universal 30 mm earmuff/visor slots & OEM pad-printing",
      },
    ],
  },
};

export type CertFilterId =
  | "ALL"
  | "EN_ISO_20345"
  | "EN_388"
  | "EN_ISO_11612"
  | "EN_ISO_20471"
  | "EN_343_342"
  | "EN_397"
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
    description: "Display full 140-SKU multi-standard export PPE & workwear catalogue",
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
    description: "EU mechanical abrasion, blade cut, tear, puncture & impact working gloves",
    matches: (s) =>
      (s.body === "EN" && (s.code.startsWith("388") || s.code.startsWith("407") || s.code.startsWith("12477"))) ||
      (s.body === "EN ISO" && (s.code.startsWith("21420") || s.code.startsWith("374"))),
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
    description: "EU Class 2 & Class 3 high-visibility daytime fluorescent & retroreflective PPE",
    matches: (s) => s.body === "EN ISO" && s.code.startsWith("20471"),
  },
  {
    id: "EN_343_342",
    label: "EN 343 / 342",
    description: "EU waterproof foul-weather rainwear & sub-zero cold-storage outerwear",
    matches: (s) => s.body === "EN" && (s.code.startsWith("343") || s.code.startsWith("342")),
  },
  {
    id: "EN_397",
    label: "EN 397",
    description: "EU industrial safety helmets & EN 812 assembly bump caps",
    matches: (s) => s.body === "EN" && (s.code.startsWith("397") || s.code.startsWith("812")),
  },
  {
    id: "ANSI_ISEA",
    label: "ANSI/ISEA",
    description: "US ANSI/ISEA 107 Hi-Vis, 105 hand protection, Z89.1 helmets & 101 apparel",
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
