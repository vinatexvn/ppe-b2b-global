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
}

/**
 * Blocks search indexing whenever VERCEL_ENV !== "production" or when the request host
 * ends with ".vercel.app" (including production deployments accessed via their .vercel.app alias).
 */
export function shouldBlockIndexing(ctx: IndexingEnvContext): boolean {
  if (ctx.vercelEnv !== "production") {
    return true;
  }
  const host = normalizeHost(ctx.host);
  if (host === "vercel.app" || host.endsWith(".vercel.app")) {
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
  | "safety-footwear"
  | "flame-resistant-workwear"
  | "hi-vis-weatherwear";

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
  safety_footwear: "safety-footwear",
  flame_resistant: "flame-resistant-workwear",
  hi_vis_weatherwear: "hi-vis-weatherwear",
};

export const CATEGORY_SEO_PAGES: readonly CategorySeoEntry[] = [
  {
    slug: "protective-clothing",
    category: "protective_clothing",
    label: CATEGORY_META.protective_clothing.label,
    shortLabel: CATEGORY_META.protective_clothing.shortLabel,
    title: "WORKX® Technical Workwear, Coveralls & FDI Suits (31 Styles) – VTGS Vietnam",
    h1: "WORKX® Technical Workwear — 31 Industrial Styles Manufactured at VTGS",
    metaDescription:
      "Direct factory production at VINATEX VN (VTGS) in Ho Chi Minh City across 31 WORKX® technical workwear styles: industrial coveralls, 2-piece FDI technician suits, 600D-knee bib overalls, and site shirts. MOQ: 300pcs, FOB/CIF/DDP Cat Lai (VNCLI).",
    overviewLead:
      "Cut on automated CNC V9E vacuum tables (< 1 mm tolerance) and sewn at the VINATEX VN (VTGS) plant in District 12, Ho Chi Minh City with programmable template stitching, double-needle felled seams, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) inspection.",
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
    slug: "flame-resistant-workwear",
    category: "flame_resistant",
    label: CATEGORY_META.flame_resistant.label,
    shortLabel: CATEGORY_META.flame_resistant.shortLabel,
    title: "WORKX® Flame-Retardant & CAT-2 Arc-Flash Workwear (EN ISO 11612 / NFPA 2112)",
    h1: "WORKX® Flame-Retardant & Arc-Flash Workwear — Inherent Meta-Aramid & 88/12",
    metaDescription:
      "Factory-direct inherent meta-aramid and 88/12 arc-rated FR coveralls, utility shirts, and trousers engineered to EN ISO 11612, NFPA 2112, and ASTM F1506 CAT-2 (12 cal/cm²) by VINATEX VN (VTGS). MOQ: 300pcs, FOB/CIF/DDP Cat Lai (VNCLI).",
    overviewLead:
      "Self-extinguishing offshore, petrochemical, foundry, and substation garments sewn at VTGS Ho Chi Minh City with para-aramid thread, spark-guarded two-way brass zippers, storm plackets, and 50 mm FR retroreflective bands.",
  },
  {
    slug: "hi-vis-weatherwear",
    category: "hi_vis_weatherwear",
    label: CATEGORY_META.hi_vis_weatherwear.label,
    shortLabel: CATEGORY_META.hi_vis_weatherwear.shortLabel,
    title: "WORKX® Hi-Vis Vests, 300D Winter Parkas & Seam-Sealed Rainwear (EN ISO 20471 / EN 343)",
    h1: "WORKX® Hi-Vis & Foul-Weather Outerwear — 300D Parkas, Rain Suits & 26 Vests",
    metaDescription:
      "Direct B2B export of WORKX® EN ISO 20471 Class 2/3 Hi-Vis vests, hot-air seam-sealed 300D PU insulated winter parkas, EN 342 cold-storage suits, and EN 343 technical rainwear by VINATEX VN (VTGS). MOQ: 300pcs, FOB/CIF/DDP Cat Lai (VNCLI).",
    overviewLead:
      "Manufactured in-house at VINATEX VN (VTGS) using hot-air PU tape seam-sealing, automated multi-needle thermal wadding quilting, fluorescent 300D PU-coated Oxford shells, and 50 mm high-gain retroreflective bands.",
  },
];

export type StandardSlug =
  | "en-iso-20345"
  | "en-iso-11612"
  | "en-iso-20471"
  | "en-343-weather"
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
    h1: "EN ISO 20471 High-Visibility Workwear — Parkas, Coveralls & Surveyor Vests",
    metaDescription:
      "Direct Vietnam factory export of EN ISO 20471:2013+A1:2016 Class 2 and Class 3 fluorescent Hi-Vis parkas, mining coveralls, site shirts, and surveyor vests by VINATEX VN (VTGS). MOQ: 300pcs, FOB/CIF/DDP Cat Lai (VNCLI).",
    technicalScope:
      "Defines European daytime chromaticity/luminance and night-time 50 mm glass-bead / microprismatic retroreflective surface areas across Class 2 torso garments and Class 3 full-limb outerwear.",
  },
  {
    slug: "en-343-weather",
    filterId: "EN_343_342",
    codeLabel: "EN 343 / EN 342",
    title: "EN 343 Seam-Sealed Waterproof Rainwear & EN 342 Cold-Storage Parkas – VTGS",
    h1: "EN 343 Waterproof & EN 342 Thermal Outerwear — Hot-Air Seam-Sealed at VTGS",
    metaDescription:
      "Procure EN 343:2019 Class 3:1 hot-air seam-sealed 300D waterproof parkas, stretch-PU rain suits, and EN 342:2017 cold-storage thermal suits directly from VINATEX VN (VTGS). MOQ: 300pcs, FOB/CIF/DDP Cat Lai (VNCLI).",
    technicalScope:
      "Covers hydrostatic water-penetration resistance (EN 343 Class 3 waterproof shell + tape-sealed seams) and sub-zero thermal insulation ensembles (EN 342) for ports, aviation, cold-chain logistics, and offshore decks.",
  },
  {
    slug: "ansi-isea",
    filterId: "ANSI_ISEA",
    codeLabel: "ANSI/ISEA",
    title: "ANSI/ISEA 107 Type R Class 2/3 Hi-Vis & Industrial Workwear – VINATEX VN Export",
    h1: "ANSI/ISEA Compliant Industrial Workwear — North American B2B Export",
    metaDescription:
      "Direct Vietnam export of ANSI/ISEA 107-2020 Type R Class 2/3 high-visibility parkas, site shirts, surveyor vests, and ANSI/ISEA 101-graded industrial coveralls (MOQ: 300pcs) from Cat Lai (VNCLI).",
    technicalScope:
      "Covers North American roadway and occupational high-visibility garment geometry (ANSI/ISEA 107-2020 Type R & Type O) and standardized industrial workwear sizing/labelling protocols (ANSI/ISEA 101).",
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
