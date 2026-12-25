import { CATALOGUE, type PpeCategory, type PpeSku, type StandardRef } from "@/data/ppe-schema";
import type { Metadata } from "next";
import {
  CATEGORY_META,
  formatStandardFull,
  formatUom,
  SITE_BASE_URL,
  skuMatchesCertFilter,
  type CertFilterId,
} from "./format";

export const CANONICAL_ORIGIN = SITE_BASE_URL;

/**
 * Builds a deterministic canonical URL on https://vinatexvn.com with no trailing slash.
 */
export function canonicalUrl(path: string): string {
  const trimmed = path.trim();
  if (trimmed === "" || trimmed === "/") {
    return CANONICAL_ORIGIN;
  }
  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  const withoutTrailingSlash = withLeadingSlash.replace(/\/+$/, "");
  return `${CANONICAL_ORIGIN}${withoutTrailingSlash}`;
}

/**
 * Extracts and normalizes the hostname from an HTTP Host / X-Forwarded-Host header value.
 */
export function normalizeHost(rawHost: string | null | undefined): string {
  if (!rawHost) return "";
  const firstSegment = rawHost.split(",")[0]?.trim().toLowerCase() ?? "";
  if (firstSegment === "") return "";
  const withoutPort = firstSegment.startsWith("[")
    ? firstSegment.replace(/\]:\d+$/, "]")
    : firstSegment.replace(/:\d+$/, "");
  return withoutPort.replace(/\.+$/, "");
}

export interface IndexingEnvContext {
  readonly vercelEnv?: string | undefined;
  readonly host?: string | null | undefined;
  readonly pathname?: string | null | undefined;
}

export const OFFICIAL_PRODUCTION_HOSTS: ReadonlySet<string> = new Set([
  "vinatexvn.com",
  "www.vinatexvn.com",
]);

export const DRAFT_OR_PREVIEW_PATH_PREFIXES = [
  "/draft",
  "/preview",
  "/staging",
] as const;

export const PUBLIC_SEARCH_AND_AI_CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
] as const;

export const DISALLOWED_CRAWL_PATHS = [
  "/api/",
  "/draft/",
  "/preview/",
  "/staging/",
] as const;

export function isDraftOrPreviewPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const clean = pathname.trim().toLowerCase();
  return DRAFT_OR_PREVIEW_PATH_PREFIXES.some(
    (prefix) => clean === prefix || clean.startsWith(`${prefix}/`),
  );
}

/**
 * Strict domain & draft separation:
 * Allows search/AI indexing ONLY when `VERCEL_ENV === "production"` AND the request host
 * is explicitly an official production domain (`vinatexvn.com` or `www.vinatexvn.com`)
 * AND the path is not a `/draft`, `/preview`, or `/staging` route.
 * Every `.vercel.app` alias, staging subdomain, local preview, or draft route receives `noindex`.
 */
export function shouldBlockIndexing(ctx: IndexingEnvContext): boolean {
  if (ctx.vercelEnv !== "production") {
    return true;
  }
  if (isDraftOrPreviewPath(ctx.pathname)) {
    return true;
  }
  const host = normalizeHost(ctx.host);
  if (!OFFICIAL_PRODUCTION_HOSTS.has(host)) {
    return true;
  }
  return false;
}

export function buildRobotsMetadata(ctx: IndexingEnvContext): NonNullable<Metadata["robots"]> {
  if (shouldBlockIndexing(ctx)) {
    return { index: false, follow: false };
  }
  return { index: true, follow: true };
}

export type CategorySlug =
  | "protective-clothing"
  | "rainwear"
  | "safety-vests"
  | "hand-protection"
  | "safety-footwear"
  | "head-protection";

export interface CategorySeoEntry {
  readonly slug: CategorySlug;
  readonly category: PpeCategory;
  readonly label: string;
  readonly shortLabel: string;
  readonly title: string;
  readonly h1: string;
  readonly metaDescription: string;
  readonly overviewLead: string;
}

export const CATEGORY_SLUG_BY_KEY: Record<PpeCategory, CategorySlug> = {
  protective_clothing: "protective-clothing",
  rainwear: "rainwear",
  safety_vests: "safety-vests",
  hand_protection: "hand-protection",
  safety_footwear: "safety-footwear",
  head_protection: "head-protection",
};

export const CATEGORY_SEO_PAGES: readonly CategorySeoEntry[] = [
  {
    slug: "protective-clothing",
    category: "protective_clothing",
    label: CATEGORY_META.protective_clothing.label,
    shortLabel: CATEGORY_META.protective_clothing.shortLabel,
    title: "WORKX® Workwear, Coveralls, FR & Winter Parkas (46 Styles) – VTGS Vietnam",
    h1: "WORKX® Workwear & Protective Uniforms — 46 Styles Manufactured at VTGS",
    metaDescription:
      "Direct factory manufacturing at VINATEX VN (VTGS) in Ho Chi Minh City across 46 WORKX® workwear styles: industrial coveralls, 2-piece FDI suits, EN ISO 11612 FR/Arc garments, 300D winter parkas, bib overalls & work shirts. MOQ: 300pcs.",
    overviewLead:
      "Cut on automated CNC V9E vacuum tables (< 1 mm tolerance) and sewn at the VINATEX VN (VTGS) plant in District 12, Ho Chi Minh City with programmable template stitching, double-needle felled seams, 100% Hashima conveyor needle detection, and ISO 2859-1 (AQL 2.5) inspection.",
  },
  {
    slug: "rainwear",
    category: "rainwear",
    label: CATEGORY_META.rainwear.label,
    shortLabel: CATEGORY_META.rainwear.shortLabel,
    title: "WORKX® Industrial Waterproof Rainwear & Seam-Sealed Rain Suits (EN 343) – VTGS",
    h1: "WORKX® Industrial Waterproof Rainwear — HF-Welded PVC & Seam-Sealed PU Suits",
    metaDescription:
      "Procure WORKX® EN 343 Class 3:1 industrial waterproof rainwear directly from VINATEX VN (VTGS): HF-welded heavy PVC rain suits, offshore bib rain sets, 170T vented rain suits, stretch-PU rainwear & FR rain overalls. MOQ: 300pcs.",
    overviewLead:
      "Engineered for offshore decks, port terminals, aviation ground handling, and utility storm shifts using needle-free high-frequency (HF) heat-welded PVC seams, hot-air PU tape seam-sealing, vented back airflow capes, and 50 mm retroreflective bands.",
  },
  {
    slug: "safety-vests",
    category: "safety_vests",
    label: CATEGORY_META.safety_vests.label,
    shortLabel: CATEGORY_META.safety_vests.shortLabel,
    title: "WORKX® Hi-Vis Reflective Safety Vests & Surveyor Vests (EN ISO 20471 / ANSI 107)",
    h1: "WORKX® Reflective Safety Vests — 26 Engineer, Surveyor & Mesh Styles",
    metaDescription:
      "Direct Vietnam factory export of 26 WORKX® EN ISO 20471 Class 2 and ANSI/ISEA 107 Type R high-visibility reflective safety vests, multi-pocket zip engineer vests, and ventilated mesh tabards by VINATEX VN (VTGS). MOQ: 300pcs.",
    overviewLead:
      "Manufactured at VINATEX VN (VTGS) across 120 gsm warp-knit polyester, ventilated birdseye mesh, and heavy 300D Oxford shells with 50 mm glass-bead or microprismatic PVC retroreflective bands, clear ID badge pockets, and corporate logo printing.",
  },
  {
    slug: "hand-protection",
    category: "hand_protection",
    label: CATEGORY_META.hand_protection.label,
    shortLabel: CATEGORY_META.hand_protection.shortLabel,
    title: "WORKX® Working & Safety Gloves (EN 388 Cut, Leather, Welding & Nitrile) – VTGS",
    h1: "WORKX® Industrial Working & Safety Gloves — 17 Certified Hand Protection Models",
    metaDescription:
      "Source 17 WORKX® industrial working and safety glove models from VINATEX VN (VTGS): EN 388 13G HPPE cut-resistant, nitrile mechanic, cleanroom PU, crinkle-latex construction, split cowhide rigger, EN 407 welding & PVC chemical gauntlets. MOQ: 300pcs.",
    overviewLead:
      "Comprehensive B2B hand-protection portfolio spanning split cowhide rigger and 35 cm welding gauntlets, 13-gauge nitrile/PU precision assembly and HPPE cut-resistant gloves, crinkle-latex masonry gloves, and double-dipped PVC/natural-rubber chemical gauntlets.",
  },
  {
    slug: "safety-footwear",
    category: "safety_footwear",
    label: CATEGORY_META.safety_footwear.label,
    shortLabel: CATEGORY_META.safety_footwear.shortLabel,
    title: "WORKX® Safety Shoes & Dielectric Boots (EN ISO 20345 / ASTM F2413) – VINATEX VN",
    h1: "WORKX® Safety Footwear — 36 Industrial, Dielectric & Executive Models",
    metaDescription:
      "Explore 36 WORKX® industrial and executive safety shoe models by VINATEX VN (VTGS): EN ISO 20345:2022 S3S/S1PS, ESD, 6kV–10kV dielectric boots, and top-grain cowhide Derby footwear. MOQ: 300pcs, FOB/CIF/DDP Cat Lai (VNCLI).",
    overviewLead:
      "Engineered for European, North American, and Japanese FDI industrial buyers—combining 200 J wide-last composite/steel toe protection, anti-perforation midsoles, Desma PU/tendon, DIP PU/PU, EVA/rubber & 300 °C HRO outsoles, semiconductor ESD dissipation, and 6 kV–10 kV electrical hazard insulation.",
  },
  {
    slug: "head-protection",
    category: "head_protection",
    label: CATEGORY_META.head_protection.label,
    shortLabel: CATEGORY_META.head_protection.shortLabel,
    title: "WORKX® Industrial Safety Helmets & Bump Caps (EN 397 / ANSI Z89.1) – VINATEX VN",
    h1: "WORKX® Safety Helmets & Head Protection — HDPE/ABS Hard Hats & Bump Caps",
    metaDescription:
      "Export WORKX® EN 397, EN 812, and ANSI/ISEA Z89.1 industrial safety helmets and ventilated ABS bump caps directly from VINATEX VN (VTGS): 4-point & 6-point suspension hard hats, full-brim mining helmets & custom logo pad-printing. MOQ: 300pcs.",
    overviewLead:
      "High-impact injection-moulded HDPE and ABS safety helmets featuring 4-point and 6-point shock-absorbing textile/LDPE suspension cradles, vented tropical airflow or non-vented electrical profiles, 5 stocked corporate shell colours, and OEM pad-printing.",
  },
];

export type StandardSlug =
  | "en-iso-20345"
  | "en-388"
  | "en-iso-11612"
  | "en-iso-20471"
  | "en-343-weather"
  | "en-397"
  | "ansi-isea"
  | "nfpa-astm";

export interface StandardSeoEntry {
  readonly slug: StandardSlug;
  readonly filterId: Exclude<CertFilterId, "ALL">;
  readonly codeLabel: string;
  readonly title: string;
  readonly h1: string;
  readonly metaDescription: string;
  readonly technicalScope: string;
}

export const STANDARD_SEO_PAGES: readonly StandardSeoEntry[] = [
  {
    slug: "en-iso-20345",
    filterId: "EN_ISO_20345",
    codeLabel: "EN ISO 20345",
    title: "EN ISO 20345:2022 Certified Safety Footwear (S3S / S1PS SR FO) – VINATEX VN",
    h1: "EN ISO 20345 Safety Footwear — EU & Global B2B Export Supply",
    metaDescription:
      "Source EN ISO 20345:2022 (S3S / S1PS SR FO) full-grain leather, nubuck, and ESD safety footwear directly from VINATEX VN (VTGS). MOQ: 300pcs, 40–45 day lead times, FOB/CIF/DDP from Cat Lai (VNCLI).",
    technicalScope:
      "Governs European safety footwear equipped with 200 J impact / 15 kN compression toe caps, anti-penetration midsoles (S3S / S1PS), ceramic/glycerine slip resistance (SR), and hydrocarbon fuel-oil outsole resistance (FO).",
  },
  {
    slug: "en-388",
    filterId: "EN_388",
    codeLabel: "EN 388",
    title: "EN 388 Mechanical, Cut-Resistant, Welding & Chemical Safety Gloves – VINATEX VN",
    h1: "EN 388 Industrial Working & Safety Gloves — Cut, Leather, Nitrile & Welding",
    metaDescription:
      "Procure EN 388:2016+A1:2018 mechanical, cut-resistant HPPE, nitrile/PU assembly, crinkle-latex, split cowhide rigger, EN 407 welding, and EN ISO 374 chemical gloves from VINATEX VN (VTGS). MOQ: 300pcs, FOB/CIF/DDP Cat Lai (VNCLI).",
    technicalScope:
      "Specifies European mechanical risk ratings across abrasion, circular/TDM blade cut resistance, tear, and puncture (EN 388), alongside thermal/welding resistance (EN 407 / EN 12477) and chemical permeation protection (EN ISO 374-1).",
  },
  {
    slug: "en-iso-11612",
    filterId: "EN_ISO_11612",
    codeLabel: "EN ISO 11612",
    title: "EN ISO 11612 & EN ISO 11611 Flame-Resistant Workwear – VINATEX VN Factory",
    h1: "EN ISO 11612 Flame-Resistant Workwear — Direct Garment Factory Export",
    metaDescription:
      "Factory-direct inherent meta-aramid and 88/12 flame-resistant coveralls engineered to EN ISO 11612:2015, EN ISO 11611:2015, and EN 1149-5:2018 by VINATEX VN (VTGS). MOQ: 300pcs, FOB/CIF/DDP Cat Lai (VNCLI).",
    technicalScope:
      "Specifies garment protection against limited flame spread (A1), convective heat (B1), radiant heat (C1), molten iron splash (E1), contact heat (F1), welding spatter (EN ISO 11611 Class 1 A1), and electrostatic discharge (EN 1149-5).",
  },
  {
    slug: "en-iso-20471",
    filterId: "EN_ISO_20471",
    codeLabel: "EN ISO 20471",
    title: "EN ISO 20471 Class 2 & Class 3 High-Visibility Workwear & Vests – VINATEX VN",
    h1: "EN ISO 20471 High-Visibility PPE — Safety Vests, Parkas, Rainwear & Coveralls",
    metaDescription:
      "Direct Vietnam factory export of EN ISO 20471:2013+A1:2016 Class 2 and Class 3 fluorescent Hi-Vis safety vests, 300D parkas, reflective rain suits, and mining coveralls by VINATEX VN (VTGS). MOQ: 300pcs, FOB/CIF/DDP Cat Lai (VNCLI).",
    technicalScope:
      "Defines European daytime chromaticity/luminance and night-time 50 mm glass-bead / microprismatic retroreflective surface areas across Class 2 torso safety vests and Class 3 full-limb outerwear.",
  },
  {
    slug: "en-343-weather",
    filterId: "EN_343_342",
    codeLabel: "EN 343 / EN 342",
    title: "EN 343 Waterproof Industrial Rainwear & EN 342 Cold-Storage Parkas – VTGS",
    h1: "EN 343 Waterproof Rainwear & EN 342 Thermal Outerwear — Seam-Sealed at VTGS",
    metaDescription:
      "Procure EN 343:2019 Class 3:1 HF-welded and hot-air seam-sealed industrial rain suits, 300D waterproof parkas, and EN 342:2017 cold-storage thermal suits directly from VINATEX VN (VTGS). MOQ: 300pcs, FOB/CIF/DDP Cat Lai (VNCLI).",
    technicalScope:
      "Covers hydrostatic water-penetration resistance (EN 343 Class 3 waterproof shell + HF-welded or tape-sealed seams) and sub-zero thermal insulation ensembles (EN 342) for ports, aviation, cold-chain logistics, and offshore decks.",
  },
  {
    slug: "en-397",
    filterId: "EN_397",
    codeLabel: "EN 397",
    title: "EN 397 Industrial Safety Helmets & EN 812 Bump Caps – VINATEX VN Export",
    h1: "EN 397 Safety Helmets & EN 812 Bump Caps — HDPE/ABS Head Protection",
    metaDescription:
      "Source EN 397:2012+A1:2012 HDPE/ABS industrial safety helmets and EN 812 ventilated bump caps with 4-point and 6-point suspensions directly from VINATEX VN (VTGS). MOQ: 300pcs, FOB/CIF/DDP Cat Lai (VNCLI).",
    technicalScope:
      "Defines European vertical shock absorption, penetration resistance, chin-strap anchorage, and electrical insulation requirements for industrial safety helmets (EN 397) and light-assembly scalp bump caps (EN 812).",
  },
  {
    slug: "ansi-isea",
    filterId: "ANSI_ISEA",
    codeLabel: "ANSI/ISEA",
    title: "ANSI/ISEA 107 Hi-Vis, 105 Safety Gloves & Z89.1 Helmets – VINATEX VN Export",
    h1: "ANSI/ISEA Compliant Industrial PPE — Vests, Gloves, Helmets & Workwear",
    metaDescription:
      "Direct Vietnam export of ANSI/ISEA 107-2020 Hi-Vis vests & parkas, ANSI/ISEA 105 working gloves, ANSI/ISEA Z89.1 hard hats, and ANSI/ISEA 101 industrial coveralls (MOQ: 300pcs) from Cat Lai (VNCLI).",
    technicalScope:
      "Covers North American occupational high-visibility geometry (ANSI/ISEA 107), hand protection mechanical/cut classification (ANSI/ISEA 105), industrial head protection (ANSI/ISEA Z89.1), and workwear sizing protocols (ANSI/ISEA 101).",
  },
  {
    slug: "nfpa-astm",
    filterId: "NFPA_ASTM",
    codeLabel: "NFPA / ASTM",
    title: "NFPA 2112 Flash-Fire, ASTM F1506 Arc-Flash & ASTM F2413 EH PPE – VINATEX VN",
    h1: "NFPA 2112, ASTM F1506 & ASTM F2413 Industrial PPE — US & Global Export",
    metaDescription:
      "Source NFPA 2112 flash-fire coveralls, ASTM F1506 CAT-2 (12 cal/cm²) arc-flash garments, and ASTM F2413-18 EH safety boots directly from VINATEX VN (VTGS). MOQ: 300pcs, shipped FOB/CIF/DDP from Cat Lai (VNCLI).",
    technicalScope:
      "Addresses North American petrochemical flash-fire garment requirements (NFPA 2112:2018), electrical arc-flash thermal performance (ASTM F1506-20a CAT 2 · ATPV 12 cal/cm²), and impact/compression/EH footwear protection (ASTM F2413-18).",
  },
];

export function findCategorySeoBySlug(slug: string): CategorySeoEntry | undefined {
  return CATEGORY_SEO_PAGES.find((entry) => entry.slug === slug);
}

export function findStandardSeoBySlug(slug: string): StandardSeoEntry | undefined {
  return STANDARD_SEO_PAGES.find((entry) => entry.slug === slug);
}

export function getProductsForCategory(
  category: PpeCategory,
  catalogue: readonly PpeSku[] = CATALOGUE,
): PpeSku[] {
  return catalogue.filter((p) => p.category === category);
}

export function getProductsForStandard(
  filterId: Exclude<CertFilterId, "ALL">,
  catalogue: readonly PpeSku[] = CATALOGUE,
): PpeSku[] {
  return catalogue.filter((p) => skuMatchesCertFilter(p, filterId));
}

/** Maps an individual StandardRef to its dedicated /standards/[slug] route when applicable. */
export function findStandardPageForRef(std: StandardRef): StandardSeoEntry | undefined {
  if (std.body === "EN ISO" && std.code.startsWith("20345")) {
    return findStandardSeoBySlug("en-iso-20345");
  }
  if (
    (std.body === "EN" &&
      (std.code.startsWith("388") || std.code.startsWith("407") || std.code.startsWith("12477"))) ||
    (std.body === "EN ISO" && (std.code.startsWith("21420") || std.code.startsWith("374")))
  ) {
    return findStandardSeoBySlug("en-388");
  }
  if (
    std.body === "EN ISO" &&
    (std.code.startsWith("11612") || std.code.startsWith("11611") || std.code.startsWith("14116"))
  ) {
    return findStandardSeoBySlug("en-iso-11612");
  }
  if (std.body === "EN ISO" && std.code.startsWith("20471")) {
    return findStandardSeoBySlug("en-iso-20471");
  }
  if (std.body === "EN" && (std.code.startsWith("343") || std.code.startsWith("342"))) {
    return findStandardSeoBySlug("en-343-weather");
  }
  if (std.body === "EN" && (std.code.startsWith("397") || std.code.startsWith("812"))) {
    return findStandardSeoBySlug("en-397");
  }
  if (std.body === "ANSI/ISEA") {
    return findStandardSeoBySlug("ansi-isea");
  }
  if (std.body === "NFPA" || std.body === "ASTM") {
    return findStandardSeoBySlug("nfpa-astm");
  }
  return undefined;
}

export function getRelatedStandardPagesForProducts(products: readonly PpeSku[]): StandardSeoEntry[] {
  return STANDARD_SEO_PAGES.filter((stdEntry) =>
    products.some((product) => skuMatchesCertFilter(product, stdEntry.filterId)),
  );
}

export function getRelatedCategoryPagesForProducts(products: readonly PpeSku[]): CategorySeoEntry[] {
  const present = new Set<PpeCategory>(products.map((p) => p.category));
  return CATEGORY_SEO_PAGES.filter((catEntry) => present.has(catEntry.category));
}

export interface ProcurementOverviewMetrics {
  readonly skuCount: number;
  readonly moqSummary: string;
  readonly leadTimeSummary: string;
  readonly quotationSummary: string;
  readonly standardsList: readonly string[];
  readonly primaryOgImage: string;
  readonly primaryOgAlt: string;
}

/**
 * Computes factual MOQ (300pcs), lead-time, and offline quotation summaries strictly from matching PpeSku records.
 */
export function computeProcurementOverview(
  products: readonly PpeSku[],
): ProcurementOverviewMetrics {
  if (products.length === 0) {
    return {
      skuCount: 0,
      moqSummary: "MOQ: 300pcs",
      leadTimeSummary: "25–50 calendar days",
      quotationSummary: "B2B Quote on Request",
      standardsList: [],
      primaryOgImage: "/og/WX-SB-S3-01.png",
      primaryOgAlt: "VINATEX VN (VTGS) Certified Industrial B2B PPE Export Catalogue",
    };
  }

  const first = products[0]!;
  const uniqueMoqLabels = Array.from(
    new Set(
      products.map((p) => `MOQ: ${p.moq.toLocaleString("en-US")}${formatUom(p.uom, p.moq)}`),
    ),
  );
  const minLead = Math.min(...products.map((p) => p.leadTimeDays));
  const maxLead = Math.max(...products.map((p) => p.leadTimeDays));
  const leadTimeSummary =
    minLead === maxLead ? `${minLead} calendar days` : `${minLead}–${maxLead} calendar days`;

  const seenStd = new Set<string>();
  const standardsList: string[] = [];
  for (const p of products) {
    for (const std of p.standards) {
      const formatted = formatStandardFull(std);
      if (!seenStd.has(formatted)) {
        seenStd.add(formatted);
        standardsList.push(formatted);
      }
    }
  }

  return {
    skuCount: products.length,
    moqSummary: uniqueMoqLabels.slice(0, 4).join(" · "),
    leadTimeSummary,
    quotationSummary: "B2B Quote on Request",
    standardsList,
    primaryOgImage: first.images[0].url,
    primaryOgAlt: first.images[0].alt,
  };
}
