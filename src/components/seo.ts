import { CATALOGUE, type PpeCategory, type PpeSku, type StandardRef } from "@/data/ppe-schema";
import type { Metadata } from "next";
import {
  CATEGORY_META,
  formatStandardFull,
  formatUom,
  formatUsdCents,
  getBestVolumePriceTier,
  getStartingPriceTier,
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
  | "safety-footwear"
  | "hand-protection"
  | "protective-clothing"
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
  safety_footwear: "safety-footwear",
  hand_protection: "hand-protection",
  protective_clothing: "protective-clothing",
  head_protection: "head-protection",
};

export const CATEGORY_SEO_PAGES: readonly CategorySeoEntry[] = [
  {
    slug: "safety-footwear",
    category: "safety_footwear",
    label: CATEGORY_META.safety_footwear.label,
    shortLabel: CATEGORY_META.safety_footwear.shortLabel,
    title: "WORKX® Safety Shoes & Dielectric Boots (EN ISO 20345 / ASTM F2413) – VINATEX VN",
    h1: "WORKX® Safety Footwear — 36 Industrial, Dielectric & Executive Models",
    metaDescription:
      "Explore 36 WORKX® industrial and executive safety shoe models by VINATEX VN (VTGS): EN ISO 20345:2022 S3S/S1PS, ESD, 6kV–10kV dielectric boots, and top-grain cowhide Derby footwear. MOQ 200 pairs, FOB/CIF/DDP Cat Lai (VNCLI).",
    overviewLead:
      "Engineered for European, North American, and Japanese FDI industrial buyers—combining 200 J wide-last composite/steel toe protection, anti-perforation midsoles, Desma PU/tendon, DIP PU/PU, EVA/rubber & 300 °C HRO outsoles, semiconductor ESD dissipation, and 6 kV–10 kV electrical hazard insulation.",
  },
  {
    slug: "hand-protection",
    category: "hand_protection",
    label: CATEGORY_META.hand_protection.label,
    shortLabel: CATEGORY_META.hand_protection.shortLabel,
    title: "WORKX® Cut-A6, Chemical & Welding Work Gloves (EN 388 / ANSI) – VINATEX VN",
    h1: "WORKX® Industrial Hand Protection — Cut A6, Latex, Chemical & Welding",
    metaDescription:
      "Direct B2B export of WORKX® industrial gloves by VINATEX VN (VTGS): 13G HPPE sandy-nitrile Cut A6 (EN 388 4X43F), crinkle-latex grip, EN 374 chemical gauntlets, and split-cowhide welding gloves from Cat Lai (VNCLI).",
    overviewLead:
      "Purpose-built industrial hand protection spanning 13-gauge HPPE sandy-nitrile Cut Level A6 precision assembly gloves, crinkle-latex mechanical rigging gloves, extended-cuff chemical/oil gauntlets, and para-aramid stitched split-cowhide welding gauntlets.",
  },
  {
    slug: "protective-clothing",
    category: "protective_clothing",
    label: CATEGORY_META.protective_clothing.label,
    shortLabel: CATEGORY_META.protective_clothing.shortLabel,
    title: "WORKX® Technical, FR & ESD Workwear (105 Styles) – VTGS Factory Vietnam",
    h1: "WORKX® Protective Workwear — 105 Styles Manufactured at VTGS Vietnam",
    metaDescription:
      "Direct factory production at VINATEX VN (VTGS) in Ho Chi Minh City across 105 WORKX® styles: EN ISO 11612 / NFPA 2112 FR & CAT-2 arc-flash coveralls, carbon-grid ESD cleanroom suits, 300D seam-sealed Hi-Vis parkas, rainwear, and 30 surveyor vests.",
    overviewLead:
      "Cut on automated CNC V9E vacuum tables (< 1 mm tolerance) and sewn at the VINATEX VN (VTGS) plant in District 12, Ho Chi Minh City with programmable template stitching, hot-air seam-sealing, automated quilting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) inspection.",
  },
  {
    slug: "head-protection",
    category: "head_protection",
    label: CATEGORY_META.head_protection.label,
    shortLabel: CATEGORY_META.head_protection.shortLabel,
    title: "WORKX® Class E Dielectric, Vented & Rescue Safety Helmets – VINATEX VN",
    h1: "WORKX® Industrial Head Protection — Class E Dielectric, Vented & Rescue",
    metaDescription:
      "B2B export of WORKX® safety helmets by VINATEX VN (VTGS): EN 397 (440 Vac, -30 °C) & ANSI Z89.1 Class E non-vented HDPE hard hats, crown-vented construction helmets, thermal rescue helmets, and 360° full-brim mining hard hats.",
    overviewLead:
      "Injection-moulded HDPE and high-impact ABS safety helmets equipped with 6-point shock-absorbing textile suspensions, glove-friendly wheel-ratchet sizing (52–63 cm), 4-point chin-strap anchors, and universal 30 mm Euro accessory slots.",
  },
];

export type StandardSlug =
  | "en-iso-20345"
  | "en-388"
  | "ansi-isea"
  | "en-iso-11612"
  | "en-397"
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
    title: "EN ISO 20345:2022 Certified Safety Footwear (S3S / S3 SR FO) – VINATEX VN",
    h1: "EN ISO 20345 Safety Footwear — EU & Global B2B Export Supply",
    metaDescription:
      "Source EN ISO 20345:2022 (S3S / S3 SR FO) full-grain leather and nubuck safety boots directly from VINATEX VN (VTGS). MOQ 200 pairs, 40–45 day lead times, FOB/CIF/DDP from Cat Lai (VNCLI).",
    technicalScope:
      "Governs European safety footwear equipped with 200 J impact / 15 kN compression toe caps, non-metallic anti-penetration midsoles (S3S / S3), ceramic/glycerine slip resistance (SR), and hydrocarbon fuel-oil outsole resistance (FO).",
  },
  {
    slug: "en-388",
    filterId: "EN_388",
    codeLabel: "EN 388",
    title: "EN 388:2016+A1:2018 Mechanical & Cut-Resistant Gloves (4X43F) – VINATEX VN",
    h1: "EN 388 Cut-Resistant Work Gloves — Level F TDM Export Supply",
    metaDescription:
      "Procure EN 388:2016+A1:2018 (4X43F) and EN ISO 21420:2020 sandy-nitrile HPPE cut-resistant gloves from VINATEX VN (VTGS). MOQ 1,200 pairs, 35-day lead time, FOB/CIF/DDP Cat Lai (VNCLI).",
    technicalScope:
      "Specifies European mechanical risk ratings across abrasion resistance (Level 4), ISO 13997 straight-blade TDM cut resistance (Level F, highest class), tear resistance (Level 4), and puncture resistance (Level 3).",
  },
  {
    slug: "ansi-isea",
    filterId: "ANSI/ISEA" === "ANSI/ISEA" ? "ANSI_ISEA" : "ANSI_ISEA",
    codeLabel: "ANSI/ISEA",
    title: "ANSI/ISEA 105 Cut A6, Z89.1 Class E & 107 Hi-Vis PPE – VINATEX VN Export",
    h1: "ANSI/ISEA Compliant Industrial PPE — North American B2B Export",
    metaDescription:
      "Direct Vietnam export of ANSI/ISEA 105-2016 Cut A6 gloves, ANSI/ISEA Z89.1 Type I Class E hard hats, and ANSI/ISEA 107 Type R Class 2/3 Hi-Vis outerwear from Cat Lai (VNCLI).",
    technicalScope:
      "Covers North American occupational safety benchmarks across hand cut resistance (ANSI/ISEA 105-2016 Cut Level A6), dielectric head protection (ANSI/ISEA Z89.1-2014 R2019 Type I Class E), and roadway/site high-visibility apparel (ANSI/ISEA 107-2020 Type R).",
  },
  {
    slug: "en-iso-11612",
    filterId: "EN_ISO_11612",
    codeLabel: "EN ISO 11612",
    title: "EN ISO 11612 & EN ISO 11611 Flame-Resistant Workwear – VINATEX VN Factory",
    h1: "EN ISO 11612 Flame-Resistant Workwear — Direct Garment Factory Export",
    metaDescription:
      "Factory-direct inherent FR and 88/12 flame-resistant coveralls engineered to EN ISO 11612:2015, EN ISO 11611:2015, and EN 1149-5:2018 by VINATEX VN (VTGS). MOQ 300 pieces, FOB/CIF/DDP Cat Lai (VNCLI).",
    technicalScope:
      "Specifies garment protection against limited flame spread (A1), convective heat (B1), radiant heat (C1), molten iron splash (E1), contact heat (F1), welding spatter (EN ISO 11611 Class 1 A1), and electrostatic discharge (EN 1149-5).",
  },
  {
    slug: "en-397",
    filterId: "EN_397",
    codeLabel: "EN 397",
    title: "EN 397:2012+A1:2012 Industrial Safety Helmets (440 Vac, -30 °C) – VINATEX VN",
    h1: "EN 397 Industrial Safety Helmets — Dielectric & Cold-Rated Export",
    metaDescription:
      "Non-vented HDPE industrial safety helmets compliant with EN 397:2012+A1:2012 (440 Vac electrical insulation, -30 °C low temperature) from VINATEX VN (VTGS). MOQ 500 pieces, FOB/CIF/DDP Cat Lai (VNCLI).",
    technicalScope:
      "Defines European shock absorption, striker penetration resistance, chin-strap release, -30 °C low-temperature pretreatment, and 440 Vac short-term electrical contact insulation for industrial safety helmets.",
  },
  {
    slug: "nfpa-astm",
    filterId: "NFPA_ASTM",
    codeLabel: "NFPA / ASTM",
    title: "NFPA 2112 Flash-Fire, ASTM F1506 Arc-Flash & ASTM F2413 EH PPE – VINATEX VN",
    h1: "NFPA 2112, ASTM F1506 & ASTM F2413 Industrial PPE — US & Global Export",
    metaDescription:
      "Source NFPA 2112 flash-fire coveralls, ASTM F1506 CAT-2 (12 cal/cm²) arc-flash garments, and ASTM F2413-18 EH safety boots directly from VINATEX VN (VTGS), shipped FOB/CIF/DDP from Cat Lai (VNCLI).",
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
  if (std.body === "EN" && std.code.startsWith("388")) {
    return findStandardSeoBySlug("en-388");
  }
  if (std.body === "ANSI/ISEA") {
    return findStandardSeoBySlug("ansi-isea");
  }
  if (std.body === "EN ISO" && (std.code.startsWith("11612") || std.code.startsWith("11611"))) {
    return findStandardSeoBySlug("en-iso-11612");
  }
  if (std.body === "EN" && std.code.startsWith("397")) {
    return findStandardSeoBySlug("en-397");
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
  readonly priceRangeSummary: string | null;
  readonly standardsList: readonly string[];
  readonly primaryOgImage: string;
  readonly primaryOgAlt: string;
}

/**
 * Computes factual MOQ, lead-time, and tier-pricing summaries strictly from matching PpeSku records.
 */
export function computeProcurementOverview(
  products: readonly PpeSku[],
): ProcurementOverviewMetrics {
  if (products.length === 0) {
    return {
      skuCount: 0,
      moqSummary: "Per SKU specification",
      leadTimeSummary: "25–50 calendar days",
      priceRangeSummary: null,
      standardsList: [],
      primaryOgImage: "/og/WX-SB-S3-01.png",
      primaryOgAlt: "VINATEX VN (VTGS) Certified Industrial B2B PPE Export Catalogue",
    };
  }

  const first = products[0]!;
  const uniqueMoqLabels = Array.from(
    new Set(
      products.map((p) => `${p.moq.toLocaleString("en-US")} ${formatUom(p.uom, p.moq)}`),
    ),
  );
  const minLead = Math.min(...products.map((p) => p.leadTimeDays));
  const maxLead = Math.max(...products.map((p) => p.leadTimeDays));
  const leadTimeSummary =
    minLead === maxLead ? `${minLead} calendar days` : `${minLead}–${maxLead} calendar days`;

  const startingCents: number[] = [];
  const bestVolumeCents: number[] = [];
  for (const p of products) {
    const start = getStartingPriceTier(p);
    const best = getBestVolumePriceTier(p);
    if (start) startingCents.push(start.unitPriceCents);
    if (best) bestVolumeCents.push(best.unitPriceCents);
  }

  let priceRangeSummary: string | null = null;
  if (products.length === 1 && startingCents[0] !== undefined) {
    const best = bestVolumeCents[0];
    priceRangeSummary =
      best !== undefined && best < startingCents[0]
        ? `${formatUsdCents(startingCents[0])} down to ${formatUsdCents(best)} / ${first.uom} (EXW list)`
        : `${formatUsdCents(startingCents[0])} / ${first.uom} (EXW list)`;
  } else if (startingCents.length > 0 && bestVolumeCents.length > 0) {
    const lowest = Math.min(...bestVolumeCents);
    const highest = Math.max(...startingCents);
    priceRangeSummary = `${formatUsdCents(lowest)} – ${formatUsdCents(highest)} USD EXW list`;
  }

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
    priceRangeSummary,
    standardsList,
    primaryOgImage: first.images[0].url,
    primaryOgAlt: first.images[0].alt,
  };
}
