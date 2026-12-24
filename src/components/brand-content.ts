import { findSku, type PpeCategory, type PpeSku } from "@/data/ppe-schema";
import type { CertFilterId } from "./format";

function mustSkuImage(code: string): string {
  const item = findSku(code);
  return item ? item.images[0].url : "/images/products/wx-sb-s3-01-s3s-composite-toe-safety-boot.webp";
}

/**
 * Engelbert Strauss-inspired Safety Footwear technical sub-filters (EN ISO 20345 & ASTM F2413).
 */
export type FootwearSubFilterId =
  | "ALL"
  | "S3_BOOTS"
  | "DIELECTRIC_EH"
  | "SPORT_ESD"
  | "FAST_ENTRY"
  | "EXECUTIVE"
  | "HEAVY_LOW";

export interface FootwearSubFilter {
  readonly id: FootwearSubFilterId;
  readonly label: string;
  readonly shortCode: string;
  readonly summary: string;
  readonly matches: (p: PpeSku) => boolean;
}

const ANKLE_AND_HIGH_BOOT_CODES = new Set([
  "WX-SB-S3-01",
  "WX-FW-ZM226",
  "WX-FW-ZM749",
  "WX-FW-ZMXF2002",
  "WX-FW-ZM373",
  "WX-FW-ZM792",
]);

const DIELECTRIC_BOOT_CODES = new Set([
  "WX-SB-S3-01",
  "WX-FW-ZM761",
  "WX-FW-ZM732",
  "WX-FW-ZM786",
  "WX-FW-ZM791",
]);

const SPORT_SNEAKER_CODES = new Set([
  "WX-FW-ZM080",
  "WX-FW-ZM707",
  "WX-FW-ZM761",
  "WX-FW-ZM815",
  "WX-FW-ZM227Y",
  "WX-FW-ZM337",
  "WX-FW-ZM806",
  "WX-FW-ZM377",
  "WX-FW-ZM733",
  "WX-FW-ZM1880",
]);

const FAST_ENTRY_CODES = new Set([
  "WX-FW-ZM211",
  "WX-FW-ZM707",
  "WX-FW-ZM709",
  "WX-FW-ZM8023",
]);

const EXECUTIVE_SHOE_CODES = new Set([
  "WX-FW-ZM377EX",
  "WX-FW-ZM8022",
  "WX-FW-ZM8023",
  "WX-FW-ZM8027",
]);

export const FOOTWEAR_SUB_FILTERS: readonly FootwearSubFilter[] = [
  {
    id: "ALL",
    label: "All Safety Shoes",
    shortCode: "ALL 36",
    summary: "Complete 36-model EN ISO 20345 & ASTM F2413 industrial and executive footwear range",
    matches: (p) => p.category === "safety_footwear",
  },
  {
    id: "S3_BOOTS",
    label: "Mid & High-Cut Boots",
    shortCode: "S3S · ANKLE",
    summary: "6-inch & 8-inch ankle-stabilizing full-grain and nubuck boots for civil, oilfield & rigging",
    matches: (p) => p.category === "safety_footwear" && ANKLE_AND_HIGH_BOOT_CODES.has(p.sku),
  },
  {
    id: "DIELECTRIC_EH",
    label: "6kV – 10kV Dielectric",
    shortCode: "EH · 6–10kV",
    summary: "Electrically insulating outsoles for M&E substations, power utilities & live-line maintenance",
    matches: (p) => p.category === "safety_footwear" && DIELECTRIC_BOOT_CODES.has(p.sku),
  },
  {
    id: "SPORT_ESD",
    label: "Sport & Flyknit ESD",
    shortCode: "S1PS · ESD",
    summary: "Ultralight EVA/rubber, microfiber & 3D Flyknit ESD sneakers for FDI electronics & logistics",
    matches: (p) => p.category === "safety_footwear" && SPORT_SNEAKER_CODES.has(p.sku),
  },
  {
    id: "HEAVY_LOW",
    label: "Leather & Nubuck Low-Cut",
    shortCode: "DIP · DESMA",
    summary: "Abrasion-resistant embossed grain leather, suede & Desma tendon-sole workshop shoes",
    matches: (p) =>
      p.category === "safety_footwear" &&
      !ANKLE_AND_HIGH_BOOT_CODES.has(p.sku) &&
      !SPORT_SNEAKER_CODES.has(p.sku) &&
      !EXECUTIVE_SHOE_CODES.has(p.sku),
  },
  {
    id: "FAST_ENTRY",
    label: "Slip-On & Velcro",
    shortCode: "QUICK-FIT",
    summary: "Laceless clean-assembly slip-ons and dual hook-and-loop fast-entry safety footwear",
    matches: (p) => p.category === "safety_footwear" && FAST_ENTRY_CODES.has(p.sku),
  },
  {
    id: "EXECUTIVE",
    label: "Executive Cowhide",
    shortCode: "DERBY · LOAFER",
    summary: "Top-grain cowhide Derby & Loafer dress shoes with concealed 200 J toe protection for plant directors",
    matches: (p) => p.category === "safety_footwear" && EXECUTIVE_SHOE_CODES.has(p.sku),
  },
];

/**
 * MASCOT Workwear-inspired Workwear & Uniforms series sub-filters (covering 100% of all 46 protective_clothing SKUs).
 */
export type WorkwearSubFilterId =
  | "ALL"
  | "COVERALLS"
  | "WORK_SUITS"
  | "FLAME_RETARDANT"
  | "WINTER_PARKAS"
  | "BIB_OVERALLS"
  | "SHIRTS_COATS";

export interface WorkwearSubFilter {
  readonly id: WorkwearSubFilterId;
  readonly label: string;
  readonly shortCode: string;
  readonly summary: string;
  readonly matches: (p: PpeSku) => boolean;
}

export const WORKWEAR_SUB_FILTERS: readonly WorkwearSubFilter[] = [
  {
    id: "ALL",
    label: "All Workwear",
    shortCode: "ALL 46",
    summary: "Complete VTGS factory-manufactured WORKX® coveralls, 2-piece suits, FR/Arc, winter parkas, bibs & shirts",
    matches: (p) => p.category === "protective_clothing",
  },
  {
    id: "COVERALLS",
    label: "Coveralls",
    shortCode: "1-PC SUITS",
    summary: "One-piece mechanics, shipbuilding, mining & 50 mm reflective offshore coveralls",
    matches: (p) => p.category === "protective_clothing" && /^WX-AP-WC/.test(p.sku),
  },
  {
    id: "WORK_SUITS",
    label: "2-Piece Work Suits",
    shortCode: "2-PC SETS",
    summary: "Two-piece FDI technician blousons, brass-snap utility jackets & reflective engineering suits",
    matches: (p) => p.category === "protective_clothing" && /^WX-AP-WB/.test(p.sku),
  },
  {
    id: "FLAME_RETARDANT",
    label: "Flame-Retardant & Arc",
    shortCode: "EN 11612 · FR",
    summary: "Inherent Meta-Aramid, 88/12 flash-fire coveralls & CAT-2 12 cal/cm² arc-flash shirts and trousers",
    matches: (p) =>
      p.category === "protective_clothing" &&
      (p.sku === "WX-CV-FR-01" || /^WX-AP-(WF|F1|S18|T39)/.test(p.sku)),
  },
  {
    id: "WINTER_PARKAS",
    label: "300D Winter & Cold-Room",
    shortCode: "EN 342 · 300D",
    summary: "Hot-air seam-sealed 300D PU insulated winter bomber jackets, parkas & sub-zero cold-storage suits",
    matches: (p) => p.category === "protective_clothing" && /^WX-AP-P\d/.test(p.sku),
  },
  {
    id: "BIB_OVERALLS",
    label: "600D-Knee Bib Overalls",
    shortCode: "BIBS",
    summary: "Heavy 265–280 gsm multi-pocket technician and 600D Oxford knee-reinforced bib overalls",
    matches: (p) => p.category === "protective_clothing" && /^WX-AP-T1/.test(p.sku),
  },
  {
    id: "SHIRTS_COATS",
    label: "Work Shirts & Coats",
    shortCode: "TOPS & COATS",
    summary: "Two-tone mining Hi-Vis shirts, birdseye mesh tees, shop coats & executive catering coats",
    matches: (p) => p.category === "protective_clothing" && /^WX-AP-(S0|J0|CH)/.test(p.sku),
  },
];

/**
 * Working & Safety Gloves technical sub-filters (covering 100% of all 17 hand_protection SKUs).
 */
export type GloveSubFilterId =
  | "ALL"
  | "LEATHER_WELDING"
  | "NITRILE_PU_CUT"
  | "LATEX_DOTTED_KNIT"
  | "PVC_RUBBER_CHEMICAL";

export interface GloveSubFilter {
  readonly id: GloveSubFilterId;
  readonly label: string;
  readonly shortCode: string;
  readonly summary: string;
  readonly matches: (p: PpeSku) => boolean;
}

export const GLOVE_SUB_FILTERS: readonly GloveSubFilter[] = [
  {
    id: "ALL",
    label: "All Safety Gloves",
    shortCode: "ALL 17",
    summary: "Complete 17-model EN 388, EN 407 & EN ISO 374 industrial working, cut, welding & chemical glove range",
    matches: (p) => p.category === "hand_protection",
  },
  {
    id: "LEATHER_WELDING",
    label: "Leather Rigger & Welding",
    shortCode: "COWHIDE · MIG",
    summary: "Split cowhide rigger gloves & 35 cm thermal-lined MIG/TIG/foundry welding gauntlets (LG001–LG012)",
    matches: (p) =>
      p.category === "hand_protection" && /^WX-GL-LG0(01|04|08|09|10|12)$/.test(p.sku),
  },
  {
    id: "NITRILE_PU_CUT",
    label: "13G Nitrile, PU & Cut HPPE",
    shortCode: "13G · CUT",
    summary: "13-gauge nitrile mechanic, low-lint cleanroom white PU & HPPE cut-resistant stamping gloves",
    matches: (p) => p.category === "hand_protection" && /^WX-GL-LG0(25|27|28)$/.test(p.sku),
  },
  {
    id: "LATEX_DOTTED_KNIT",
    label: "Crinkle Latex & PVC-Dotted",
    shortCode: "GRIP · KNIT",
    summary: "Crinkle natural-latex construction/glass gloves & PVC-dotted seamless cotton logistics gloves",
    matches: (p) =>
      p.category === "hand_protection" && /^WX-GL-LG0(13|15|16|18|19)$/.test(p.sku),
  },
  {
    id: "PVC_RUBBER_CHEMICAL",
    label: "PVC & Rubber Chemical",
    shortCode: "EN 374 · CHEM",
    summary: "Fully dipped red PVC petrochemical gauntlets (27–45 cm) & acid/alkali black industrial rubber gloves",
    matches: (p) => p.category === "hand_protection" && /^WX-GL-LG0(22|31|34)$/.test(p.sku),
  },
];

/**
 * Extracts a concise MASCOT / Strauss technical callout badge for the product card corner.
 */
export function getSkuTechnicalBadge(product: PpeSku): {
  readonly label: string;
  readonly tone: "orange" | "dark" | "amber" | "emerald" | "sky";
} {
  const { sku, category } = product;
  if (category === "safety_footwear") {
    if (sku === "WX-FW-ZM761") return { label: "6kV DIELECTRIC · FLYKNIT", tone: "orange" };
    if (DIELECTRIC_BOOT_CODES.has(sku) && sku !== "WX-SB-S3-01") {
      return { label: "10kV DIELECTRIC · EH", tone: "orange" };
    }
    if (sku === "WX-SB-S3-01") return { label: "S3S · HRO 300°C · EH", tone: "orange" };
    if (EXECUTIVE_SHOE_CODES.has(sku)) return { label: "EXECUTIVE COWHIDE · S1P", tone: "dark" };
    if (ANKLE_AND_HIGH_BOOT_CODES.has(sku)) return { label: "HIGH-ANKLE RIGGING · S3", tone: "amber" };
    if (SPORT_SNEAKER_CODES.has(sku)) return { label: "S1PS · ESD ULTRALIGHT", tone: "emerald" };
    return { label: "S1PS · SR FO · ESD", tone: "dark" };
  }

  if (category === "hand_protection") {
    if (sku === "WX-GL-LG028") return { label: "EN 388 · HPPE CUT LEVEL C", tone: "orange" };
    if (sku === "WX-GL-LG009" || sku === "WX-GL-LG010" || sku === "WX-GL-LG012") {
      return { label: "EN 407 · WELDING GAUNTLET", tone: "orange" };
    }
    if (sku === "WX-GL-LG022" || sku === "WX-GL-LG031" || sku === "WX-GL-LG034") {
      return { label: "EN ISO 374 · CHEMICAL", tone: "amber" };
    }
    if (sku === "WX-GL-LG025" || sku === "WX-GL-LG027") {
      return { label: "13G PRECISION · EN 388", tone: "sky" };
    }
    return { label: "EN 388 · HEAVY WORKING", tone: "dark" };
  }

  if (category === "rainwear") {
    if (sku === "WX-AP-RC501") return { label: "EN 343 · FR RAIN OVERALL", tone: "orange" };
    if (sku === "WX-AP-RC401" || sku === "WX-AP-RC401R") {
      return { label: "STRETCH-PU · SEAM-TAPED", tone: "sky" };
    }
    return { label: "EN 343 · 100% WATERPROOF", tone: "sky" };
  }

  if (category === "safety_vests") {
    return { label: "EN ISO 20471 · HI-VIS VEST", tone: "emerald" };
  }

  if (category === "head_protection") {
    if (sku === "WX-HH-SH228") return { label: "EN 812 · ABS BUMP CAP", tone: "dark" };
    return { label: "EN 397 · ANSI Z89.1 HELMET", tone: "amber" };
  }

  // protective_clothing (Workwear, FR & Winter Parkas)
  if (sku === "WX-AP-F13" || sku === "WX-AP-F15") {
    return { label: "INHERENT META-ARAMID FR", tone: "orange" };
  }
  if (sku === "WX-AP-S18" || sku === "WX-AP-T39" || sku === "WX-AP-F12") {
    return { label: "CAT-2 · 12 CAL/CM² ARC", tone: "orange" };
  }
  if (sku === "WX-CV-FR-01" || /^WX-AP-WF/.test(sku)) {
    return { label: "EN ISO 11612 · NFPA 2112", tone: "orange" };
  }
  if (/^WX-AP-P\d/.test(sku)) return { label: "300D SEAM-SEALED · EN 342", tone: "amber" };
  if (/^WX-AP-T1/.test(sku)) return { label: "600D OXFORD · BIB OVERALL", tone: "amber" };
  if (/^WX-AP-WB/.test(sku)) return { label: "VTGS 2-PIECE · FDI SUIT", tone: "sky" };
  if (/^WX-AP-WC(23|30|48|52|55|66)/.test(sku)) {
    return { label: "HI-VIS REFLECTIVE COVERALL", tone: "orange" };
  }
  return { label: "VTGS CNC V9E · AQL 2.5", tone: "dark" };
}

/**
 * MASCOT Workwear-inspired Kinetic Hero Stage Slides (4 separated product category spotlights:
 * Workwear · Safety Footwear · Safety Gloves · Industrial Rainwear).
 */
export interface HeroMotionSlide {
  readonly id: string;
  readonly indexLabel: string;
  readonly tabTitle: string;
  readonly tabSub: string;
  readonly eyebrow: string;
  readonly headlineAccent: string;
  readonly summary: string;
  readonly telemetryTag: string;
  readonly targetCategory: PpeCategory;
  readonly primarySku: string;
  readonly secondarySkus: readonly [string, string];
}

export const HERO_MOTION_SLIDES: readonly HeroMotionSlide[] = [
  {
    id: "workwear",
    indexLabel: "01",
    tabTitle: "Workwear & Uniforms",
    tabSub: "VTGS Plant · 46 Styles",
    eyebrow: "SEPARATED CATEGORY 01 · COVERALLS, 2-PC SUITS, FR & 300D PARKAS",
    headlineAccent: "Workwear & Uniforms",
    summary:
      "46 factory-direct garment styles cut on CNC V9E tables at VINATEX VN (VTGS): industrial coveralls, 2-piece FDI suits, EN ISO 11612 FR/Arc garments, 300D winter parkas, and 600D-knee bib overalls.",
    telemetryTag: "MOQ: 300PCS · EN ISO 13688 / 11612 · HASHIMA QC",
    targetCategory: "protective_clothing",
    primarySku: "WX-AP-WC30",
    secondarySkus: ["WX-CV-FR-01", "WX-AP-WB11"],
  },
  {
    id: "rainwear",
    indexLabel: "02",
    tabTitle: "Industrial Rainwear",
    tabSub: "EN 343 · 7 Rain Suits",
    eyebrow: "SEPARATED CATEGORY 02 · HF-WELDED PVC & SEAM-SEALED PU RAINWEAR",
    headlineAccent: "Industrial Rainwear",
    summary:
      "100% waterproof two-piece industrial rain suits, offshore reflective bib-trouser rain sets, ultralight stretch-PU taped rainwear, and flame-retardant PVC refinery rain overalls.",
    telemetryTag: "MOQ: 300PCS · EN 343 CLASS 3:1 · 100% WATERPROOF",
    targetCategory: "rainwear",
    primarySku: "WX-AP-RC401R",
    secondarySkus: ["WX-AP-RC401", "WX-AP-RC031R"],
  },
  {
    id: "gloves",
    indexLabel: "03",
    tabTitle: "Safety Gloves",
    tabSub: "EN 388 · 17 Models",
    eyebrow: "SEPARATED CATEGORY 03 · CUT HPPE, LEATHER, WELDING & NITRILE GLOVES",
    headlineAccent: "Working & Safety Gloves",
    summary:
      "17 certified hand-protection models: 13G HPPE cut-resistant, black nitrile mechanic, cleanroom white PU, split cowhide rigger, 35 cm welding gauntlets, crinkle-latex, and PVC chemical gloves.",
    telemetryTag: "MOQ: 300PCS · EN 388 · EN 407 · EN ISO 374",
    targetCategory: "hand_protection",
    primarySku: "WX-GL-LG025",
    secondarySkus: ["WX-GL-LG028", "WX-GL-LG012"],
  },
  {
    id: "footwear",
    indexLabel: "04",
    tabTitle: "Safety Footwear",
    tabSub: "EN 20345 · 36 Models",
    eyebrow: "SEPARATED CATEGORY 04 · 200 J TOE, 6kV–10kV DIELECTRIC & ESD SHOES",
    headlineAccent: "Safety Footwear",
    summary:
      "36 studio-engineered industrial, rigging, ESD semiconductor, 10 kV substation dielectric, and Executive top-grain cowhide Derby safety shoe models graded across EU 34–47.",
    telemetryTag: "MOQ: 300PCS · EN ISO 20345:2022 · ASTM F2413",
    targetCategory: "safety_footwear",
    primarySku: "WX-FW-ZM732",
    secondarySkus: ["WX-FW-ZMXF2002", "WX-SB-S3-01"],
  },
];

/**
 * MASCOT Workwear-style "Tested to Work by Industry" sector matrix (100% crisp studio imagery).
 */
export interface IndustrySolution {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly environments: string;
  readonly standardsSummary: string;
  readonly description: string;
  readonly featuredSku: string;
  readonly image: string;
  readonly targetCategory: PpeCategory | "ALL";
  readonly targetCert?: CertFilterId;
  readonly targetFootwearSub?: FootwearSubFilterId;
  readonly targetWorkwearSub?: WorkwearSubFilterId;
  readonly targetGloveSub?: GloveSubFilterId;
}

export const INDUSTRY_SOLUTIONS: readonly IndustrySolution[] = [
  {
    id: "offshore-petrochemical",
    code: "SECTOR 01",
    title: "Oil, Gas, Offshore & Petrochemical",
    environments: "Refineries · LNG Terminals · Drilling Rigs · Turnaround Crews",
    standardsSummary: "EN ISO 11612 · NFPA 2112 · ASTM F1506 CAT-2 · EN 1149-5",
    description:
      "Self-extinguishing inherent meta-aramid and 88/12 arc-rated coveralls sewn with aramid thread, spark-guarded brass zippers, and 50 mm FR retroreflective bands.",
    featuredSku: "WX-AP-F12",
    image: mustSkuImage("WX-AP-F12"),
    targetCategory: "protective_clothing",
    targetWorkwearSub: "FLAME_RETARDANT",
  },
  {
    id: "semiconductor-fdi",
    code: "SECTOR 02",
    title: "Semiconductor, Electronics & FDI Plants",
    environments: "Wafer Fabs · SMT Assembly · Precision Optics · Battery Gigafactories",
    standardsSummary: "EN ISO 20345 S1PS ESD · 13G Cleanroom PU Gloves · FDI Suits",
    description:
      "Ultralight ESD-dissipative safety sneakers and low-lint 13G PU/nitrile precision assembly gloves paired with concealed-placket two-piece FDI technician uniforms.",
    featuredSku: "WX-GL-LG025",
    image: mustSkuImage("WX-GL-LG025"),
    targetCategory: "hand_protection",
    targetGloveSub: "NITRILE_PU_CUT",
  },
  {
    id: "power-utilities-me",
    code: "SECTOR 03",
    title: "Power Grids, Substations & M&E Utilities",
    environments: "HV Substations · Grid Switching · Solar/Wind · Industrial M&E",
    standardsSummary: "ASTM F2413 EH (6kV–10kV) · CAT-2 12 cal/cm² Arc · EN 397 Helmets",
    description:
      "6 kV and 10 kV dielectric insulated safety footwear (ZM732, ZM786, ZM791) alongside non-vented electrical safety helmets and CAT-2 12 cal/cm² arc-flash utility uniforms.",
    featuredSku: "WX-FW-ZM732",
    image: mustSkuImage("WX-FW-ZM732"),
    targetCategory: "safety_footwear",
    targetFootwearSub: "DIELECTRIC_EH",
  },
  {
    id: "heavy-industry-welding",
    code: "SECTOR 04",
    title: "Heavy Engineering, Welding & Shipbuilding",
    environments: "Foundries · Structural Steel · Shipyards · Automotive Stamping",
    standardsSummary: "EN 407 Welding Gauntlets · EN 388 HPPE Cut · EN ISO 11611 FR",
    description:
      "35 cm split cowhide welding gauntlets (LG012), 13G HPPE cut-resistant stamping gloves (LG028), 280 gsm inherent FR coveralls, and HRO 300 °C foundry boots.",
    featuredSku: "WX-GL-LG012",
    image: mustSkuImage("WX-GL-LG012"),
    targetCategory: "hand_protection",
    targetGloveSub: "LEATHER_WELDING",
  },
  {
    id: "ports-aviation-coldchain",
    code: "SECTOR 05",
    title: "Ports, Highway, Aviation & Storm Shifts",
    environments: "Container Terminals · Ground Handling · Monsoon & Offshore Decks",
    standardsSummary: "EN 343 Class 3:1 Rainwear · EN ISO 20471 Vests · ANSI 107",
    description:
      "100% waterproof HF-welded PVC and stretch-PU seam-taped industrial rain suits paired with 26 EN ISO 20471 high-visibility engineer and traffic marshal safety vests.",
    featuredSku: "WX-AP-RC401R",
    image: mustSkuImage("WX-AP-RC401R"),
    targetCategory: "rainwear",
  },
  {
    id: "civil-construction-rigging",
    code: "SECTOR 06",
    title: "Civil Construction, Mining & Site Headwear",
    environments: "Infrastructure · Quarries · Tower Erection · Site Management",
    standardsSummary: "EN 397 / ANSI Z89.1 Helmets · EN ISO 20345 S3S · 600D Oxford",
    description:
      "Vented & full-brim HDPE/ABS industrial safety helmets (SH105, SH109), 8-inch high-cut rigging boots (ZMXF2002), and two-tone mining coveralls.",
    featuredSku: "WX-HH-SH109",
    image: mustSkuImage("WX-HH-SH109"),
    targetCategory: "head_protection",
  },
];

/**
 * Interactive 4-Core Safety Footwear Protection Architecture (paired with live studio boot preview).
 */
export const FOOTWEAR_ANATOMY_LAYERS = [
  {
    step: "01",
    code: "200 J IMPACT SHIELD",
    title: "Wide-Last Composite & Steel Toe Architecture",
    spotlightSku: "WX-SB-S3-01",
    detail:
      "200 Joule impact and 15 kN static compression toe caps engineered on ergonomic wide Asian/European industrial lasts—preventing forefoot pinch across 8–12 hour shifts.",
  },
  {
    step: "02",
    code: "4 OUTSOLE TECHNOLOGIES",
    title: "Anti-Perforation Midsole & Multi-Terrain Tread Systems",
    spotlightSku: "WX-FW-ZMXF2002",
    detail:
      "1,100 N nail-penetration barrier paired with 4 specialized sole systems: Desma PU/tendon-rubber, direct-injected dual-density PU/PU (DIP), ultralight high-rebound EVA/rubber, and 300 °C HRO solid nitrile rubber.",
  },
  {
    step: "03",
    code: "ESD & 6kV–10kV EH",
    title: "Semiconductor ESD Dissipation & Live-Line Dielectric Rating",
    spotlightSku: "WX-FW-ZM732",
    detail:
      "Controlled electrostatic discharge (ESD) outsoles protecting sensitive SMT/wafer lines, alongside dedicated 6 kV (ZM761) and 10 kV (ZM732, ZM786, ZM791) dielectric models for M&E utilities.",
  },
  {
    step: "04",
    code: "BREATHABLE UPPERS",
    title: "Top-Grain Cowhide, Split Nubuck, Microfiber & 3D Flyknit",
    spotlightSku: "WX-FW-ZM8022",
    detail:
      "Water-repellent full-grain cowhide and sand/wheat nubuck for rugged sites, wipe-clean microfiber and 3D Flyknit for tropical cleanrooms, plus pigskin-lined Executive Derby & Loafer models.",
  },
] as const;

/**
 * MASCOT "Tested to Work"-inspired Proprietary TH- Functional Textile Specifications.
 */
export const FUNCTIONAL_FABRICS_MATRIX = [
  {
    code: "TH-Y-FR1 / TH-Y-FR2",
    category: "Flame-Retardant & Arc",
    composition: "C98/ESD2 (270 gsm) · 100% Cotton FR (330–400 gsm) · 88/12 & Meta-Aramid",
    standards: "EN ISO 11612 · EN ISO 11611 · EN 1149-5 · NFPA 2112 / CAT-2",
    performance: "Self-extinguishing zero-melt char formation; sewn with aramid thread & FR reflective trim.",
  },
  {
    code: "TH-Y-321 / TH-Y-330 / D35",
    category: "Permanent Conductive ESD",
    composition: "T65/C34/ESD1 (155–240 gsm) & T99/ESD1 (220 gsm) 5 mm Carbon Grid/Stripe",
    standards: "EN 1149-1/-3/-5 · ANSI/ESD STM2.1 · Cleanroom Low-Lint",
    performance: "Permanent woven carbon filament stable across repeated industrial washes for wafer & SMT plants.",
  },
  {
    code: "TH-Y-265 / TH-Y-266 / 350",
    category: "Heavy Industrial Khaki Twill",
    composition: "T65/C35 · T80/C20 · CVC 60/40 · 100% Cotton 3/1 Twill (195–280 gsm)",
    standards: "ISO 13934-1 Tensile · ISO 105-C06 Wash Fastness · OEKO-TEX® 100",
    performance: "70+ stocked industrial colourways guaranteeing shade continuity across multi-year B2B rollouts.",
  },
  {
    code: "TH-R-T761 / TH-Y-NZ107",
    category: "Mechanical Stretch & Welding Denim",
    composition: "T80/C18/SP2 70D Elastane Twill (248 gsm) · 100% Cotton 11.5–12.5 oz Denim",
    standards: "EN ISO 13688 · ASTM D5034 High-Tear · Industrial Laundry 60–75 °C",
    performance: "Dynamic elastane recovery for agile mechanics and heavy 10×7 indigo denim for shipyard grinding.",
  },
  {
    code: "300D PU OXFORD / STRETCH-PU",
    category: "All-Weather Hi-Vis & Rainwear",
    composition: "300D Fluorescent PU-Coated Oxford + Thermal Wadding · 3-Ply FR Laminate",
    standards: "EN ISO 20471 Class 2/3 · EN 343 Class 3:1 · EN 342 Cold Room",
    performance: "Hot-air tape seam-sealing and high-frequency welding blocking wind and hydrostatic head.",
  },
  {
    code: "TH-Y-MA1 / TH-Y-MA3",
    category: "Healthcare & Pharma Twill",
    composition: "JT65/C35 2/2 & 3/1 Medical Twill (226–230 gsm) · T94/SP6 Stretch Scrub",
    standards: "OEKO-TEX® Standard 100 · 60 °C Clinical Wash · AATCC Antibacterial Option",
    performance: "Soft skin-contact handfeel, chlorine-resistant dye stability, and low particulate shedding.",
  },
] as const;

export const VTGS_FACTORY_PILLARS = [
  {
    id: "01",
    metric: "< 1.0 mm",
    title: "CAD Pattern Grading & CNC V9E Automated Cutting",
    detail:
      "Digital pattern engineering for EU, US, and Japanese sizing blocks cut on automated V9E vacuum CNC tables in District 12, Ho Chi Minh City.",
  },
  {
    id: "02",
    metric: "2-Needle + Bar-Tack",
    title: "Programmable Template Sewing & Stress Reinforcement",
    detail:
      "Automated CNC template stitching on collars, storm plackets, and cargo flaps paired with double-needle felled seams and dense crotch/pocket bar-tacking.",
  },
  {
    id: "03",
    metric: "100% Waterproof",
    title: "Hot-Air Seam-Sealing & Automated Thermal Quilting",
    detail:
      "In-house hot-air PU tape seam-sealing machines and automated multi-needle wadding quilting lines for EN 343 rainwear and EN 342 cold-storage parkas.",
  },
  {
    id: "04",
    metric: "AQL 2.5 · Needle QC",
    title: "100% Conveyor Needle Detection & Export Lot Dossiers",
    detail:
      "Every finished garment passes Japanese-standard conveyor metal/needle detection followed by ISO 2859-1 (AQL 2.5) inspection prior to container stuffing.",
  },
] as const;

export const B2B_EXPORT_STEPS = [
  {
    step: "STEP 01",
    title: "Fabric Hanger & Spec Matching",
    timeline: "24–48 Hours",
    detail: "Select from 111 studio-certified WORKX® SKUs or 32 stocked TH- functional fabrics; physical swatch hangers couriered via DHL/FedEx.",
  },
  {
    step: "STEP 02",
    title: "CAD Maquette & Counter-Sample",
    timeline: "5–7 Calendar Days",
    detail: "Custom corporate colourblocking, embroidery/heat-transfer logo placement, and physical pre-production sample sign-off.",
  },
  {
    step: "STEP 03",
    title: "VTGS Automated Production & QC",
    timeline: "25–50 Calendar Days",
    detail: "CNC V9E cutting, specialized line assembly, seam-sealing, 100% conveyor needle detection, and AQL 2.5 pre-shipment report.",
  },
  {
    step: "STEP 04",
    title: "Cat Lai (VNCLI) FOB / CIF / DDP",
    timeline: "Full Trade Dossier",
    detail: "Export cartonization by department/size with EUR.1 (EU), REX, VJEPA (Japan), Form B (US), Packing List, and Lot CQ reports.",
  },
] as const;

/**
 * Editorial Content Articles, Factory Engineering Programs & Trade Exhibition Reports.
 * Combines studio-retouched VTGS District 12 factory photography and ASIAFAS 2026 / WORKX SAFETY
 * exhibition photography under /images/editorial/, kept 100% separate from WORKX® Profile Catalog SKU cards.
 */
export interface EditorialGalleryItem {
  readonly url: `/images/editorial/${string}.webp`;
  readonly alt: string;
  readonly caption: string;
  readonly locationTag: string;
}

export interface EditorialSectionBlock {
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

export interface EditorialSpecMetric {
  readonly label: string;
  readonly value: string;
}

export interface EditorialArticle {
  readonly id: string;
  readonly programCode: string;
  readonly badge: string;
  readonly dateLabel: string;
  readonly publishedIso: string;
  readonly readTime: string;
  readonly seoTitle: string;
  readonly metaDescription: string;
  readonly seoKeywords: readonly string[];
  readonly title: string;
  readonly excerpt: string;
  readonly image: `/images/editorial/${string}.webp`;
  readonly imageAlt: string;
  readonly imageCaption: string;
  readonly gallery: readonly EditorialGalleryItem[];
  readonly targetCategory: PpeCategory;
  readonly relatedStandardSlugs: readonly (
    | "en-iso-20345"
    | "en-388"
    | "en-iso-11612"
    | "en-iso-20471"
    | "en-343-weather"
    | "en-397"
    | "ansi-isea"
    | "nfpa-astm"
  )[];
  readonly relatedSkus: readonly string[];
  readonly highlights: readonly string[];
  readonly specMetrics: readonly EditorialSpecMetric[];
  readonly sections: readonly EditorialSectionBlock[];
  readonly paragraphs: readonly string[];
}

export const EDITORIAL_ARTICLES: readonly EditorialArticle[] = [
  {
    id: "japanese-hashima-needle-detection-aql-quality-control",
    programCode: "PROGRAM 01 · ZERO-CONTAMINATION QC",
    badge: "FACTORY QC · 100% HASHIMA NEEDLE-FREE",
    dateLabel: "December 2026 · VTGS Plant, District 12 HCMC",
    publishedIso: "2026-12-24",
    readTime: "6 min read",
    seoTitle: "100% Hashima Needle Detection & AQL 2.5 PPE Quality Control | VINATEX VN",
    metaDescription:
      "Inside VINATEX VN (VTGS) Japanese-standard PPE quality control in Ho Chi Minh City: 100% Hashima conveyor needle detection, one-way isolated cleanroom packing, and ISO 2859-1 AQL 2.5 export inspection (MOQ: 300pcs).",
    seoKeywords: [
      "100% needle detection garment factory Vietnam",
      "Hashima conveyor needle detector workwear export",
      "Japanese standard PPE manufacturer Vietnam",
      "ISO 2859-1 AQL 2.5 workwear quality control",
      "contamination free industrial uniform supplier",
    ],
    title:
      "Zero-Contamination PPE Manufacturing: Inside VTGS 100% Hashima Conveyor Needle Detection & Isolated Cleanroom Packing",
    excerpt:
      "How VINATEX VN (VTGS) enforces Japanese-grade broken-needle elimination, enclosed cleanroom polybag sealing, and one-way glass pass-through cartonization across every export workwear lot.",
    image: "/images/editorial/vtgs-hashima-conveyor-needle-detector-qc.webp",
    imageAlt:
      "Polybagged reflective workwear garments passing through a Japanese Hashima conveyor needle detector tunnel into an isolated glass-partitioned packing room at VINATEX VN (VTGS)",
    imageCaption:
      "Every sealed WORKX® and OEM export garment passes individually through our calibrated Japanese Hashima conveyor metal-and-needle detection tunnel prior to carton entry.",
    gallery: [
      {
        url: "/images/editorial/vtgs-hashima-conveyor-needle-detector-qc.webp",
        alt: "Japanese Hashima conveyor needle detector inspecting sealed dark-navy reflective workwear at VTGS Ho Chi Minh City plant",
        caption:
          "Stage 03 — Calibrated Japanese Hashima conveyor magnetic-induction tunnel scanning 100% of finished polybagged garments for ferrous fragments down to Fe 0.8–1.0 mm.",
        locationTag: "VTGS QC CLEANROOM · TUNNEL GATE",
      },
      {
        url: "/images/editorial/vtgs-needle-free-cleanroom-japan-export-packing.webp",
        alt: "VTGS needle-free isolation room operator receiving passed garments through a one-way glass hatch and packing moisture-lined export cartons stamped Made in Viet Nam",
        caption:
          "Stage 04 — One-way glass pass-through isolation room: garments that clear the Hashima sensor discharge directly into a sealed packing zone with moisture-barrier carton liners.",
        locationTag: "VTGS ISOLATION ROOM · JAPAN EXPORT LINE",
      },
      {
        url: "/images/editorial/vtgs-cleanroom-workwear-folding-finishing-line.webp",
        alt: "Two uniformed VTGS finishing technicians folding and sorting dark-navy reflective technical trousers inside an enclosed cleanroom",
        caption:
          "Stage 01 — Partitioned finishing room where uniformed VTGS technicians inspect thread trimming, reflective tape adhesion, and measurement tolerances before folding.",
        locationTag: "VTGS FINISHING HALL · DISTRICT 12",
      },
      {
        url: "/images/editorial/vtgs-individual-polybag-moisture-seal-inspection.webp",
        alt: "VTGS quality control technician in grey corporate polo shirt sealing a barcode-labelled moisture-barrier polybag around technical workwear",
        caption:
          "Stage 02 — Individual size-coded polybag sealing on white inspection tables, isolating finished garments from ambient dust and humidity before conveyor metal scanning.",
        locationTag: "VTGS POLYBAG QC · LOT TRACEABILITY",
      },
    ],
    targetCategory: "protective_clothing",
    relatedStandardSlugs: ["ansi-isea", "en-iso-20471"],
    relatedSkus: ["WX-AP-WB11", "WX-AP-WC30", "WX-FW-ZM080"],
    highlights: [
      "100% individual garment scan on Japanese Hashima conveyor needle detector",
      "Physical one-way glass partition separating sewing/finishing from export cartonization",
      "9-point daily Fe test-card calibration log archived per export PO & lot number",
      "ISO 2859-1 (AQL 2.5 Major / 4.0 Minor) pre-shipment dossier issued before stuffing",
    ],
    specMetrics: [
      { label: "METAL DETECTION", value: "100% Hashima Conveyor" },
      { label: "ISOLATION ARCHITECTURE", value: "One-Way Glass Hatch" },
      { label: "SAMPLING STANDARD", value: "ISO 2859-1 AQL 2.5" },
      { label: "EXPORT MOQ", value: "MOQ: 300pcs / SKU" },
    ],
    sections: [
      {
        heading: "Why Foreign-Object & Broken-Needle Control Matters in Industrial B2B PPE",
        paragraphs: [
          "For Japanese trading houses, European semiconductor fabs, pharmaceutical cleanrooms, and petrochemical turnaround contractors, a single fractured sewing-needle tip embedded inside a felled seam represents an unacceptable occupational and product-liability hazard. Traditional spot-check metal wands cannot guarantee zero metal contamination across multi-thousand-piece uniform rollouts.",
          "At the VINATEX VN (VTGS) manufacturing facility in District 12, Ho Chi Minh City, broken-needle prevention begins on the sewing floor with strict needle-exchange ledger control—requiring operators to account for every fragment of a damaged needle before a replacement is issued—and culminates in mandatory 100% automated conveyor detection.",
        ],
      },
      {
        heading: "Inside Our Partitioned Finishing & One-Way Hashima Pass-Through Architecture",
        paragraphs: [
          "As documented in our factory quality workflow, finished garments first enter an enclosed, brightly lit finishing room separated from the main sewing lines. Uniformed VTGS inspectors verify seam symmetry, bar-tack density, and garment dimensions before folding and sealing each unit inside a size-barcoded moisture-barrier polybag.",
          "Each sealed polybag is then placed onto our Japanese Hashima conveyor needle detector. Crucially, the discharge end of the Hashima conveyor passes directly through a physical glass wall into a locked, needle-free cartonization room. Scissors, staples, metal cutters, and personal metallic items are strictly prohibited inside this isolation zone—ensuring zero cross-contamination between uninspected and passed stock.",
        ],
      },
      {
        heading: "Moisture-Lined Export Cartonization & Lot Traceability for EU, US & Japan Buyers",
        paragraphs: [
          "Inside the isolated packing room, dedicated logistics technicians receive passed garments from the conveyor chute and pack heavy-duty double-wall export cartons lined with internal polyethylene moisture barriers—preventing tropical humidity condensation during ocean transit from Cat Lai Port (VNCLI) to Tokyo, Rotterdam, Hamburg, or Los Angeles.",
          "Every B2B order starting from MOQ: 300pcs receives a complete quality dossier containing Hashima daily 9-point calibration records, non-magnetic hardware verification (brass/resin zippers and snaps), and an ISO 2859-1 (AQL 2.5) pre-shipment inspection report.",
        ],
      },
    ],
    paragraphs: [
      "At the VINATEX VN (VTGS) facility in District 12, Ho Chi Minh City, every finished WORKX® and OEM garment undergoes mandatory 100% automated scanning through a Japanese Hashima conveyor needle detector.",
      "The discharge belt of the Hashima tunnel feeds directly through a physical one-way glass partition into an isolated, metal-free cartonization cleanroom—eliminating any possibility of mixing uninspected garments with export-ready stock.",
      "Inside the isolation zone, passed garments are packed into polyethylene-lined export cartons with full ISO 2859-1 (AQL 2.5) lot traceability for Japanese, European, and North American B2B buyers (MOQ: 300pcs).",
    ],
  },
  {
    id: "automated-technical-workwear-manufacturing-plant-vietnam",
    programCode: "PROGRAM 02 · AUTOMATED GARMENT PLANT",
    badge: "VTGS FACTORY · CNC & DIRECT-DRIVE LINES",
    dateLabel: "December 2026 · District 12 Plant, HCMC",
    publishedIso: "2026-12-24",
    readTime: "7 min read",
    seoTitle: "Automated Technical Workwear & PPE Factory in Vietnam | VTGS Plant Tour",
    metaDescription:
      "Tour the VINATEX VN (VTGS) automated PPE and technical workwear factory in Ho Chi Minh City: vacuum spreading & CNC cutting tables, Bruce double-needle lockstitch, Hikari direct-drive overlock, and seam-sealing (MOQ: 300pcs).",
    seoKeywords: [
      "technical workwear manufacturer Vietnam",
      "automated PPE garment factory Ho Chi Minh City",
      "industrial coverall OEM factory MOQ 300pcs",
      "FDI factory uniform manufacturer Vietnam",
      "double needle workwear sewing plant",
    ],
    title:
      "Inside the VINATEX VN (VTGS) Automated Garment Plant: How Precision Cutting, Bruce & Hikari Lines Engineer Heavy-Duty Workwear",
    excerpt:
      "Step onto our District 12 production floor in Ho Chi Minh City to see how long-bed vacuum spreading, CNC cutting, computerized Bruce lockstitching, and Hikari overlock lines deliver consistent industrial durability at MOQ: 300pcs.",
    image: "/images/editorial/vtgs-district12-automated-garment-plant-panorama.webp",
    imageAlt:
      "Elevated wide-angle panorama of the VINATEX VN (VTGS) garment plant in District 12 Ho Chi Minh City showing automated sewing lines, long vacuum spreading and cutting table, and HVLS climate control",
    imageCaption:
      "Elevated view of the VTGS District 12 production hall: multi-line computerized sewing stations in the foreground, parallel to our full-length vacuum spreading and automated CNC cutting bed.",
    gallery: [
      {
        url: "/images/editorial/vtgs-district12-automated-garment-plant-panorama.webp",
        alt: "Main production hall of VINATEX VN (VTGS) in Ho Chi Minh City featuring synchronized sewing lines and long automated cutting table",
        caption:
          "Integrated single-floor material flow: raw fabric racks at the rear feed directly onto the long spreading & CNC cutting table, transferring bundled panels straight to adjacent sewing lines.",
        locationTag: "VTGS PLANT · MAIN PRODUCTION BAY",
      },
      {
        url: "/images/editorial/vtgs-bruce-computerized-lockstitch-workwear-line.webp",
        alt: "Uniformed VTGS operators stitching dark-navy technical workwear on computerized Bruce and Brother industrial sewing machines",
        caption:
          "Computerized Bruce and Brother direct-drive lockstitch & twin-needle stations executing uniform stitch tension across 240–400 gsm heavy industrial twills and FR fabrics.",
        locationTag: "LINE 01 & 02 · LOCKSTITCH ASSEMBLY",
      },
      {
        url: "/images/editorial/vtgs-hikari-direct-drive-overlock-sewing-line.webp",
        alt: "Hikari computerized direct-drive overlock sewing line under continuous LED task lighting at VINATEX VN plant",
        caption:
          "Dedicated Hikari computerized direct-drive overlock and safety-stitch line under high-CRI linear LED task lighting for fray-free internal seam encapsulation.",
        locationTag: "LINE 03 · HIKARI OVERLOCK & REINFORCEMENT",
      },
      {
        url: "/images/editorial/vtgs-vinatex-vn-synchronized-production-lines.webp",
        alt: "Full-capacity shift across three synchronized sewing lines and cutting department beneath the VINATEX VN corporate banner",
        caption:
          "Three synchronized production lines engineered for rapid modular changeover—supporting both 300-piece B2B corporate rollouts and multi-container international distributor contracts.",
        locationTag: "VINATEX VN · MULTI-LINE SHIFT",
      },
    ],
    targetCategory: "protective_clothing",
    relatedStandardSlugs: ["ansi-isea", "en-343-weather"],
    relatedSkus: ["WX-AP-T13", "WX-AP-WC55", "WX-AP-WB18"],
    highlights: [
      "Single-floor lean flow from raw-roll racking to vacuum spreading & CNC V9E cutting (< 1.0 mm tolerance)",
      "Computerized Bruce, Brother & Hikari direct-drive sewing machines with automated thread-tension control",
      "Programmable template sewing, hot-air PU tape seam-sealing & multi-needle thermal quilting in-house",
      "Modular line balancing supporting MOQ: 300pcs per SKU without compromising heavy-duty seam specs",
    ],
    specMetrics: [
      { label: "CUTTING PRECISION", value: "CNC Vacuum (< 1.0 mm)" },
      { label: "SEWING ARCHITECTURE", value: "Bruce · Brother · Hikari" },
      { label: "WEATHERPROOFING", value: "Hot-Air Seam-Sealing" },
      { label: "PRODUCTION LEAD TIME", value: "25–50 Calendar Days" },
    ],
    sections: [
      {
        heading: "Engineered Specifically for Technical Workwear—Not Fast-Fashion Subcontracting",
        paragraphs: [
          "Standard fashion apparel factories often struggle with industrial PPE construction: 265–400 gsm high-tenacity twills, 600D Oxford knee pockets, para-aramid flame-retardant threads, and 50 mm retroreflective tapes quickly overwhelm light-duty machinery, causing skipped stitches, seam puckering, and inconsistent sizing across large chest/waist grades.",
          "VINATEX VN (VTGS) engineered its District 12, Ho Chi Minh City plant specifically around technical workwear and weatherproof outerwear. Our floor layout connects raw textile storage directly to a full-length spreading and CNC V9E vacuum cutting table—holding pattern tolerances under 1.0 mm across European (S–4XL), North American, and Japanese industrial grading blocks.",
        ],
      },
      {
        heading: "Inside Our Computerized Bruce, Brother & Hikari Sewing Cells",
        paragraphs: [
          "Across our main assembly lines, uniformed operators run computerized Bruce and Brother lockstitch stations alongside dedicated Hikari direct-drive safety-stitch and 5-thread overlock lines. Continuous suspended linear LED arrays deliver shadow-free needle-point illumination, while overhead HVLS fans and evaporative HVAC ducting maintain stable humidity and operator focus throughout the shift.",
          "High-stress garment zones—including crotch gussets, cargo bellows pockets, tool loops, two-way brass zipper storm plackets, and 600D knee-pad pouches—are reinforced using programmable CNC template stitching and dense multi-point bar-tacking engineered to survive 60–75 °C industrial tunnel laundering.",
        ],
      },
      {
        heading: "Agile MOQ: 300pcs Capacity for Regional Distributors & Corporate Uniform Programs",
        paragraphs: [
          "By combining automated pattern cutting with modular cell balancing, VTGS eliminates the 3,000-piece minimums imposed by legacy mega-factories. International PPE distributors and multi-site FDI plants can order any of our 75 WORKX® garment styles—or commission custom colourblocked OEM uniforms—at a unified MOQ: 300pcs per SKU with mixed sizing.",
          "For foul-weather and cold-chain programs (EN 343 Class 3:1 rainwear and EN 342 sub-zero parkas), panels transition directly to our in-house hot-air PU tape seam-sealing and automated thermal wadding quilting stations before entering the 100% Hashima needle-detection cleanroom.",
        ],
      },
    ],
    paragraphs: [
      "The VINATEX VN (VTGS) District 12 facility integrates raw textile racking, full-length spreading and CNC V9E vacuum cutting (< 1.0 mm tolerance), and three computerized sewing lines on a single climate-controlled production floor.",
      "Uniformed operators utilize computerized Bruce, Brother, and Hikari direct-drive industrial machines paired with programmable template stitching, double-needle felled seams, and hot-air PU seam-sealing to handle 195–400 gsm technical fabrics.",
      "Modular line architecture allows B2B distributors and corporate buyers to launch certified WORKX® or private-label workwear programs starting at MOQ: 300pcs per SKU with 25–50 calendar day lead times.",
    ],
  },
  {
    id: "4-point-fabric-inspection-32-functional-textile-archive",
    programCode: "PROGRAM 03 · FUNCTIONAL TEXTILE ARCHIVE",
    badge: "TEXTILE LAB · 4-POINT ROLL QC & 32 FABRICS",
    dateLabel: "December 2026 · VTGS Warehouse & Booth M-01",
    publishedIso: "2026-12-24",
    readTime: "6 min read",
    seoTitle: "4-Point PPE Fabric Inspection & 32 Stocked Workwear Textiles | VTGS",
    metaDescription:
      "See how VINATEX VN (VTGS) eliminates dye-lot drift using 4-point backlit roll inspection machines, high-bay climate-protected roll storage, and 32 standardized TH- functional workwear fabrics (OEKO-TEX 100, EN 1149-5, EN ISO 11612).",
    seoKeywords: [
      "4 point fabric inspection workwear manufacturer",
      "EN 1149-5 ESD cleanroom fabric garment Vietnam",
      "EN ISO 11612 flame retardant textile workwear",
      "OEKO-TEX 100 industrial twill uniform supplier",
      "workwear shade continuity multi year rollout",
    ],
    title:
      "Eliminating Dye-Lot Drift in Multi-Year Uniform Rollouts: Inside Our 32-Fabric TH- Archive & 4-Point Backlit Roll Inspection",
    excerpt:
      "Explore our high-bay stocked textile warehouse, QR-coded VTGS physical swatch hangers, and illuminated 4-point roll inspection tables guaranteeing shade and tensile consistency across repeat B2B orders.",
    image: "/images/editorial/vtgs-qr-fabric-swatch-hangers-roll-warehouse.webp",
    imageAlt:
      "Three official VTGS CÔNG TY TNHH VINATEX VN QR-coded physical fabric swatch hangers held inside a high-bay textile warehouse stocked ceiling-high with colour-sorted fabric rolls",
    imageCaption:
      "Official QR-coded VTGS physical fabric swatch hangers inside our multi-tier textile roll warehouse—giving B2B buyers instant access to 32 standardized TH- functional weaves and 70+ stocked colourways.",
    gallery: [
      {
        url: "/images/editorial/vtgs-qr-fabric-swatch-hangers-roll-warehouse.webp",
        alt: "VTGS QR-coded fabric swatch hangers in front of multi-tier racks of stocked industrial twill, ESD, and medical workwear fabric rolls",
        caption:
          "32 standardized TH- textile codes stocked across ceiling-high racks: heavy 3/1 industrial twills, mechanical stretch weaves, 5 mm carbon-grid ESD fabrics, and healthcare twills.",
        locationTag: "VTGS TEXTILE ARCHIVE · 70+ COLOURWAYS",
      },
      {
        url: "/images/editorial/vtgs-4point-backlit-fabric-inspection-machine.webp",
        alt: "VTGS quality technician operating an illuminated 4-point backlit fabric roll inspection machine on sky-blue functional workwear fabric",
        caption:
          "ASTM D5430 4-Point System roll inspection: incoming textile rolls run across our angled LED lightbox to detect slubs, broken picks, width variance, and center-to-selvedge shading before cutting.",
        locationTag: "VTGS QC DESK · 4-POINT LIGHTBOX",
      },
      {
        url: "/images/editorial/vtgs-high-bay-functional-textile-roll-storage.webp",
        alt: "Heavy-duty blue and orange high-bay steel pallet racking storing poly-wrapped functional textile rolls with electric reach forklift in warehouse aisle",
        caption:
          "Polyethylene-wrapped roll storage on heavy-duty multi-tier steel racking with electric reach-truck handling—protecting greige and dyed lots from moisture, UV fade, and abrasion.",
        locationTag: "VTGS ROLL WAREHOUSE · LOT SEGREGATION",
      },
      {
        url: "/images/editorial/asiafas-2026-booth-m01-international-buyer.webp",
        alt: "International B2B buyer at ASIAFAS 2026 Booth M-01 standing beside the functional fabric swatch wall, medical coat, and blue ESD cleanroom garment",
        caption:
          "From warehouse rack to international trade floor: European buyer reviewing physical TH- ESD and industrial swatch hangers live at Booth M-01 during ASIAFAS 2026.",
        locationTag: "ASIAFAS 2026 · BOOTH M-01 TEXTILE WALL",
      },
    ],
    targetCategory: "protective_clothing",
    relatedStandardSlugs: ["en-iso-11612", "ansi-isea"],
    relatedSkus: ["WX-AP-WB12", "WX-AP-S03", "WX-AP-CH02"],
    highlights: [
      "32 standardized TH- functional fabrics backed by OEKO-TEX® Standard 100 & mill test dossiers",
      "Mandatory ASTM D5430 4-point backlit lightbox roll inspection prior to vacuum spreading",
      "High-bay dye-lot segregated roll racking across 70+ stocked industrial & healthcare shades",
      "QR-coded physical VTGS swatch hangers couriered via DHL/FedEx within 24–48 hours",
    ],
    specMetrics: [
      { label: "STOCKED ARCHIVE", value: "32 TH- Codes · 70+ Shades" },
      { label: "ROLL QC PROTOCOL", value: "4-Point LED Lightbox" },
      { label: "CERTIFIED INPUTS", value: "OEKO-TEX 100 · EN 1149 · FR" },
      { label: "SWATCH DISPATCH", value: "24–48h DHL / FedEx" },
    ],
    sections: [
      {
        heading: "Solving the #1 Headache in Corporate Workwear Procurement: Replenishment Shade Drift",
        paragraphs: [
          "Every B2B uniform distributor and multi-plant HSE buyer knows the risk of ad-hoc open-market fabric sourcing: a replenishment batch ordered 12 months after initial rollout arrives noticeably warmer, cooler, or lighter in gsm than year-one garments—forcing costly rejections or mismatched site crews.",
          "VINATEX VN (VTGS) solves replenishment drift through an internal, standardized 32-code functional textile archive (TH- series) housed in high-bay, lot-indexed steel pallet racking. Spanning 195–280 gsm heavy industrial twills across 70+ active colourways, 248 gsm elastane mechanical-stretch twills, 11.5–12.5 oz welding denims, 5 mm conductive carbon-grid ESD cleanroom weaves (EN 1149-5), and 270–400 gsm flame-retardant fabrics (EN ISO 11612), every specification is locked to master ΔE spectrophotometric shade standards.",
        ],
      },
      {
        heading: "Inside Pre-Production 4-Point Backlit Lightbox Inspection",
        paragraphs: [
          "Before a single roll is cleared for the spreading table, VTGS quality technicians mount sample rolls onto our angled, backlit LED fabric inspection machine under the ASTM D5430 4-Point System. Back-illumination immediately exposes subtle yarn slubs, reed marks, pinhole coating voids on 300D waterproof shells, or selvedge-to-center shade variations invisible on flat tables.",
          "Simultaneously, roll width, actual gsm weight, and shrinkage allowances are logged per dye-lot so our CAD pattern room calibrates cutting markers precisely—preventing post-laundry dimensional distortion after 60–75 °C industrial washing.",
        ],
      },
      {
        heading: "Request Physical QR-Coded VTGS Swatch Hangers Before Committing Your PO",
        paragraphs: [
          "As showcased at Booth M-01 during the 2026 Asia Fashion (Vietnam) Show, every TH- fabric code is available on QR-coded physical VTGS swatch hangers displaying fiber composition, weave structure, gsm weight, and certified compliance scope.",
          "Procurement teams can request physical swatch hangers couriered directly to their European, US, Japanese, or Middle Eastern office within 24–48 hours—then pair any approved TH- fabric with our 111 WORKX® models starting at MOQ: 300pcs.",
        ],
      },
    ],
    paragraphs: [
      "VINATEX VN (VTGS) maintains an internal 32-code TH- functional textile archive across high-bay steel roll storage—covering 70+ stocked industrial twill colourways, EN 1149-5 carbon-grid ESD weaves, OEKO-TEX® 100 medical twills, and EN ISO 11612 flame-retardant fabrics.",
      "Incoming textile rolls undergo backlit LED 4-point inspection (ASTM D5430) to verify weave integrity, gsm uniformity, and center-to-selvedge shade continuity before entering the CNC cutting department.",
      "QR-coded physical VTGS swatch hangers are dispatched globally via DHL/FedEx within 24–48 hours to lock master shade approval prior to bulk production (MOQ: 300pcs).",
    ],
  },
  {
    id: "asiafas-2026-european-fr-arc-flash-workwear-inspection",
    programCode: "PROGRAM 04 · ASIAFAS 2026 FR & ARC PROGRAM",
    badge: "TRADE EXHIBITION · OFFSHORE FR & ARC-FLASH",
    dateLabel: "December 2026 · ASIAFAS Show & VTGS Plant",
    publishedIso: "2026-12-24",
    readTime: "6 min read",
    seoTitle: "ASIAFAS 2026: European Buyers Inspect WORKX® EN ISO 11612 FR & Arc PPE",
    metaDescription:
      "Dispatch from ASIAFAS 2026 in Ho Chi Minh City: European HSE buyers conduct live seam tear-downs on WORKX® EN ISO 11612, NFPA 2112 & CAT-2 12 cal/cm² flame-resistant workwear manufactured at VTGS (MOQ: 300pcs).",
    seoKeywords: [
      "EN ISO 11612 flame retardant workwear Vietnam",
      "NFPA 2112 flash fire coverall manufacturer",
      "CAT-2 12 cal arc flash utility uniform OEM",
      "ASIAFAS 2026 Vietnam PPE workwear exhibition",
      "inherent meta-aramid FR coveralls export",
    ],
    title:
      "ASIAFAS 2026 Field Report: European Procurement Tear-Down of WORKX® Offshore FR & CAT-2 Arc-Flash Garments—From Booth to Factory Line",
    excerpt:
      "Why international offshore, petrochemical, and power-utility buyers moved straight from hands-on FR seam inspections at our ASIAFAS 2026 booth to technical line audits at our District 12 plant.",
    image: "/images/editorial/european-buyer-fr-turnout-inspection.webp",
    imageAlt:
      "European B2B procurement buyer inspecting the double storm placket and 50 mm FR retroreflective trim on a WORKX fluorescent orange flame-resistant turnout suit at ASIAFAS 2026",
    imageCaption:
      "Hands-on garment tear-down at ASIAFAS 2026: a European procurement specialist examines concealed brass-zipper thermal isolation plackets and FR reflective trim on a WORKX® offshore turnout suit.",
    gallery: [
      {
        url: "/images/editorial/european-buyer-fr-turnout-inspection.webp",
        alt: "European buyer checking storm placket stitching and 50 mm FR reflective tape on WORKX fluorescent orange flame-retardant jacket",
        caption:
          "Close-range inspection of double storm-flap closure geometry, high-collar throat protection, and industrial-wash-rated 50 mm FR retroreflective bands.",
        locationTag: "ASIAFAS 2026 · LIVE GARMENT TEAR-DOWN",
      },
      {
        url: "/images/editorial/vtgs-workx-team-european-buyer-consultation.webp",
        alt: "VINATEX VN (VTGS) executive and merchandising specialists consulting with a European buyer beside WORKX flame-resistant and high-visibility outerwear",
        caption:
          "Direct engineering dialogue: VTGS leadership and export merchandisers reviewing EN ISO 11612 / NFPA 2112 bill-of-materials specs and European sizing blocks with visiting buyers.",
        locationTag: "ASIAFAS 2026 · VTGS MERCHANDISING DESK",
      },
      {
        url: "/images/editorial/vtgs-pre-cutting-textile-roll-quality-check.webp",
        alt: "VTGS factory technician checking incoming functional fabric roll across illuminated lightbox machine prior to CNC pattern cutting",
        caption:
          "25 minutes from the convention center: every FR and antistatic textile lot is verified on backlit inspection rollers at our District 12 plant before automated spreading.",
        locationTag: "VTGS PLANT · PRE-CUTTING LIGHTBOX QC",
      },
      {
        url: "/images/editorial/vtgs-bruce-computerized-lockstitch-workwear-line.webp",
        alt: "Computerized double-needle industrial sewing stations at VTGS plant assembling heavy-duty protective workwear",
        caption:
          "Production execution: computerized lockstitch and double-needle felled-seam assembly preventing seam burst during flash-fire thermal shrinkage.",
        locationTag: "VTGS PLANT · FR & HEAVY SEAM LINE",
      },
    ],
    targetCategory: "protective_clothing",
    relatedStandardSlugs: ["en-iso-11612", "nfpa-astm"],
    relatedSkus: ["WX-AP-F12", "WX-CV-FR-01", "WX-AP-S18"],
    highlights: [
      "Inherent Meta-Aramid, C98/ESD2 antistatic FR (270 gsm) & 88/12 CAT-2 (12 cal/cm²) arc-rated weaves",
      "100% para-aramid sewing thread on structural seams so stitching never melts under flash-fire exposure",
      "Two-way heavy brass zippers isolated behind double storm plackets to prevent skin heat conduction",
      "Factory floor located 25 minutes from central Ho Chi Minh City for same-day buyer technical audits",
    ],
    specMetrics: [
      { label: "THERMAL STANDARDS", value: "EN ISO 11612 · NFPA 2112" },
      { label: "ARC-FLASH RATING", value: "CAT-2 · ATPV 12 cal/cm²" },
      { label: "SEAM CONSTRUCTION", value: "Para-Aramid Felled Seams" },
      { label: "MINIMUM ORDER", value: "MOQ: 300pcs / Style" },
    ],
    sections: [
      {
        heading: "What Experienced European HSE Buyers Look For First on an FR Garment",
        paragraphs: [
          "Certified flame-retardant fabric alone does not make a compliant offshore or substation garment. During live inspections at the 2026 Asia Fashion (Vietnam) Show in Ho Chi Minh City, visiting European workwear importers immediately turned WORKX® turnout suits and coveralls inside out—checking whether trim components matched the thermal rating of the outer shell.",
          "In flash-fire (NFPA 2112) and convective/radiant heat (EN ISO 11612 A1 B1 C1 E1 F1) incidents, standard polyester sewing thread liquefies at roughly 255 °C, causing seams to split open and expose the wearer. Every WORKX® FR coverall, jacket, shirt, and trouser is assembled with heat-resistant aramid sewing thread, FR-certified 50 mm retroreflective bands, and two-way brass zippers isolated from skin contact by overlapping storm plackets.",
        ],
      },
      {
        heading: "Bridging Exhibition Consultation Directly to Our District 12 Manufacturing Line",
        paragraphs: [
          "Because VINATEX VN (VTGS) operates its own automated garment plant in District 12—just 25 minutes from Ho Chi Minh City's main exhibition hub—international buyers move seamlessly from booth sample review to live factory verification on the same business trip.",
          "On the plant floor, buyers audit how incoming antistatic FR rolls (such as TH-Y-FR1 270 gsm C98/ESD2 and TH-Y-FR2 400 gsm heavy foundry twill) clear backlit 4-point roll inspection before precision cutting, twin-needle felled leg/arm seam stitching, dense bar-tack reinforcement, and 100% Hashima needle detection.",
        ],
      },
      {
        heading: "9 Studio-Engineered WORKX® FR & Arc-Flash Models Ready at MOQ: 300pcs",
        paragraphs: [
          "Our dedicated Flame-Retardant & Arc division spans inherent meta-aramid offshore coveralls (WX-AP-F13, WX-AP-F15), 88/12 CAT-2 12 cal/cm² utility shirts and cargo trousers (WX-AP-S18, WX-AP-T39, WX-AP-F12), heavy welding coveralls (WX-CV-FR-01), and EN ISO 14116 FR foul-weather rainwear (WX-AP-RC501).",
          "All 9 models are available for factory-direct B2B export or private-label OEM customization starting at MOQ: 300pcs per SKU under FOB, CIF, or DDP Incoterms.",
        ],
      },
    ],
    paragraphs: [
      "At ASIAFAS 2026 in Ho Chi Minh City, European PPE distributors conducted hands-on construction audits of WORKX® offshore flame-retardant and CAT-2 (12 cal/cm²) arc-flash garments.",
      "Inspectors verified critical life-safety details including non-melting para-aramid seam thread, thermally isolated two-way brass zipper storm plackets, and industrial-laundry-rated 50 mm FR retroreflective bands.",
      "Backed by backlit pre-cutting roll QC and computerized twin-needle assembly at our nearby District 12 plant, all 9 WORKX® FR models ship factory-direct starting at MOQ: 300pcs.",
    ],
  },
  {
    id: "workx-safety-head-to-toe-ppe-footwear-workwear-program",
    programCode: "PROGRAM 05 · WORKX® HEAD-TO-TOE PPE",
    badge: "WORKX SAFETY · FOOTWEAR + WORKWEAR B2B",
    dateLabel: "December 2026 · Booth M-02 & VTGS Dispatch",
    publishedIso: "2026-12-24",
    readTime: "6 min read",
    seoTitle: "WORKX® Head-to-Toe B2B PPE Program: Safety Shoes & Workwear at MOQ 300pcs",
    metaDescription:
      "Consolidate 36 EN ISO 20345 / 10kV dielectric WORKX® safety footwear models and 75 VTGS factory-manufactured technical workwear styles on a single export container at MOQ: 300pcs per SKU.",
    seoKeywords: [
      "head to toe PPE distributor program Vietnam",
      "EN ISO 20345 safety shoes OEM MOQ 300pcs",
      "10kV dielectric safety boots supplier",
      "consolidate workwear and safety footwear FOB Vietnam",
      "WORKX safety footwear and FDI uniforms",
    ],
    title:
      "The WORKX® Head-to-Toe B2B Consolidation Program: Pairing 36 EN ISO 20345 Safety Shoe Models with 75 Factory Workwear Styles",
    excerpt:
      "How regional PPE distributors and FDI plant directors streamline vendor management by consolidating certified safety footwear, technical workwear, FR suits, and 300D Hi-Vis outerwear on one Bill of Lading.",
    image: "/images/editorial/workx-safety-booth-m02-head-to-toe-ppe-display.webp",
    imageAlt:
      "WORKX SAFETY exhibition stand at Booth M-02 showcasing coordinated grey two-piece FDI technician uniform, safety helmets, Hi-Vis surveyor vest, fall-arrest harness, and industrial buyer",
    imageCaption:
      "The dedicated WORKX SAFETY stand (Booth M-02): demonstrating head-to-toe corporate PPE coordination across FDI two-piece technician uniforms, Hi-Vis outerwear, and EN ISO 20345 safety footwear.",
    gallery: [
      {
        url: "/images/editorial/workx-safety-booth-m02-head-to-toe-ppe-display.webp",
        alt: "WORKX SAFETY fascia sign above head-to-toe industrial PPE exhibition stand with FDI workwear mannequin and helmet wall",
        caption:
          "Coordinated corporate identity: WORKX® two-piece FDI technician blousons paired with matching site headwear, high-visibility vests, and multi-terrain safety footwear.",
        locationTag: "WORKX SAFETY · BOOTH M-02 SHOWCASE",
      },
      {
        url: "/images/editorial/workx-safety-buyer-inspecting-fdi-uniform-ppe.webp",
        alt: "Industrial procurement buyer evaluating WORKX two-piece grey engineering uniform and PPE equipment rack at trade show",
        caption:
          "FDI facility and industrial M&E buyers evaluating pocket ergonomics, scratch-free concealed plackets, and multi-category PPE bundling options.",
        locationTag: "BOOTH M-02 · FDI & M&E BUYER REVIEW",
      },
      {
        url: "/images/editorial/vtgs-district12-automated-garment-plant-panorama.webp",
        alt: "VINATEX VN (VTGS) automated garment factory floor in Ho Chi Minh City manufacturing WORKX technical workwear",
        caption:
          "Direct garment manufacturing anchor: all 75 WORKX® workwear, FR, and 300D weatherwear styles are cut and sewn in-house at our District 12 plant.",
        locationTag: "VTGS PLANT · 75 GARMENT SKUS IN-HOUSE",
      },
      {
        url: "/images/editorial/vtgs-cleanroom-workwear-folding-finishing-line.webp",
        alt: "VTGS finishing cleanroom technicians folding and barcode-sorting workwear lots for consolidated multi-SKU export dispatch",
        caption:
          "Department-level carton sorting: workwear and footwear lots are barcode-indexed by site division and EU/US size breakdown prior to consolidated container stuffing.",
        locationTag: "VTGS FINISHING · CONSOLIDATED PACKING",
      },
    ],
    targetCategory: "safety_footwear",
    relatedStandardSlugs: ["en-iso-20345", "nfpa-astm"],
    relatedSkus: ["WX-FW-ZM732", "WX-FW-ZMXF2002", "WX-SB-S3-01"],
    highlights: [
      "111 studio-certified SKUs under one brand architecture: 36 Safety Shoes + 75 Workwear/FR/Hi-Vis garments",
      "4 specialized outsole technologies: Desma PU/tendon, DIP dual-density PU/PU, EVA/rubber & 300 °C HRO",
      "Dedicated semiconductor ESD Flyknit sneakers, 6kV–10kV dielectric substation boots & Executive cowhide Derbys",
      "Single MOQ: 300pcs per SKU with free size mixing across EU 34–47 footwear and S–4XL garments",
    ],
    specMetrics: [
      { label: "CATALOGUE BREADTH", value: "36 Shoes + 75 Garments" },
      { label: "FOOTWEAR COMPLIANCE", value: "EN ISO 20345 · ASTM EH" },
      { label: "SIZE GRADING", value: "EU 34–47 & Garment S–4XL" },
      { label: "UNIFIED MOQ", value: "MOQ: 300pcs (Mixed Sizes)" },
    ],
    sections: [
      {
        heading: "Why B2B Importers Are Consolidating Garments & Safety Footwear onto One Export Manifest",
        paragraphs: [
          "Managing separate garment factories for coveralls, rainwear suppliers for winter parkas, and footwear vendors for safety shoes multiplies freight forwarder fees, customs brokerage clearances, AQL inspection trips, and working-capital lockups—especially for regional distributors serving 500- to 5,000-worker industrial accounts.",
          "As demonstrated at our dedicated WORKX SAFETY pavilion (Booth M-02), VINATEX VN (VTGS) structures its 111-SKU export catalogue as an integrated head-to-toe B2B system: pairing 75 VTGS-manufactured technical garment models directly with 36 studio-engineered EN ISO 20345:2022 and ASTM F2413-18 safety footwear models.",
        ],
      },
      {
        heading: "36 Safety Footwear Models Across 6 Specialized Industrial Applications",
        paragraphs: [
          "Rather than offering generic commodity boots, the WORKX® footwear matrix covers every specialized plant role: 8-inch high-cut full-grain rigging boots (WX-FW-ZMXF2002), 6 kV and 10 kV dielectric insulated substation shoes (WX-FW-ZM761, WX-FW-ZM732, WX-FW-ZM786), ultralight 3D Flyknit and microfiber ESD sneakers for semiconductor SMT lines (WX-FW-ZM080, WX-FW-ZM707), Desma tendon-sole workshop shoes, and top-grain cowhide Executive Derby/Loafer safety shoes (WX-FW-ZM8022, WX-FW-ZM8023) allowing plant directors to transition from boardroom to shop floor with 200 J toe protection.",
          "Every footwear SKU is graded across EU sizes 34–47 on ergonomic wide industrial lasts with 200 J composite or steel toe caps and 1,100 N anti-perforation midsoles.",
        ],
      },
      {
        heading: "Unified MOQ: 300pcs with Mixed Sizes & Consolidated LCL/FCL Loading",
        paragraphs: [
          "Distributors and corporate procurement teams can mix sizes freely within the 300-piece minimum per SKU—for example, combining 300 pairs of S1PS ESD sneakers across EU 36–45 with 300 two-piece FDI technician suits (WX-AP-WB11) and 300 EN ISO 20471 surveyor vests (WX-AP-RF017) in a single consolidated shipment.",
          "All garment lots clear our District 12 finishing and Hashima needle-detection cleanroom before co-loading with footwear pallets for unified FOB, CIF, or DDP dispatch from Cat Lai Port (VNCLI).",
        ],
      },
    ],
    paragraphs: [
      "The WORKX® Head-to-Toe B2B PPE program enables international distributors and FDI plant buyers to consolidate 36 EN ISO 20345 safety footwear models with 75 VTGS factory-manufactured workwear, FR, and Hi-Vis styles on a single export shipment.",
      "Footwear engineering spans 200 J wide-last composite/steel toes, 4 outsole platforms (Desma PU/tendon, DIP PU/PU, EVA/rubber, 300 °C HRO), semiconductor ESD dissipation, 6 kV–10 kV dielectric boots, and Executive cowhide Derby models.",
      "Every SKU operates on a unified MOQ: 300pcs with free size mixing across EU 34–47 and S–4XL, cutting LCL/FCL freight and customs overhead.",
    ],
  },
  {
    id: "direct-fob-cif-ddp-cat-lai-port-ppe-export-evfta-vjepa",
    programCode: "PROGRAM 06 · CAT LAI (VNCLI) EXPORT DESK",
    badge: "GLOBAL LOGISTICS · FOB / CIF / DDP & EUR.1",
    dateLabel: "December 2026 · VTGS Logistics & Export Desk",
    publishedIso: "2026-12-24",
    readTime: "5 min read",
    seoTitle: "Direct FOB, CIF & DDP Workwear Export from Cat Lai Port (VNCLI) | VTGS",
    metaDescription:
      "How VINATEX VN (VTGS) executes direct factory PPE export from Cat Lai Port (VNCLI), Ho Chi Minh City: 5–7 day CAD counter-samples, electric forklift pallet staging, EVFTA EUR.1, Japan VJEPA & DDP delivery (MOQ: 300pcs).",
    seoKeywords: [
      "FOB Cat Lai Port workwear manufacturer Vietnam",
      "EVFTA EUR.1 PPE garment exporter Vietnam",
      "VJEPA Japan uniform supplier Ho Chi Minh City",
      "CIF DDP industrial workwear shipping Vietnam",
      "7 day OEM workwear counter sample Vietnam",
    ],
    title:
      "From 7-Day CAD Counter-Sample to Cat Lai Port (VNCLI): How VTGS Executes Direct FOB, CIF & DDP Global PPE Export",
    excerpt:
      "Eliminate trading-company markups and customs delays with direct factory merchandising, 5–7 day physical counter-samples, moisture-sealed export pallet staging, and preferential EVFTA EUR.1 / Japan VJEPA origin dossiers.",
    image: "/images/editorial/vtgs-export-warehouse-forklift-cat-lai-dispatch.webp",
    imageAlt:
      "VTGS warehouse operator driving a Platter 10 electric reach-truck forklift stacking sealed export cartons stamped Made in Viet Nam for Cat Lai Port container loading",
    imageCaption:
      "VTGS finished-goods warehouse in District 12, Ho Chi Minh City: electric reach-truck staging sealed, lot-indexed export cartons ('MADE IN VIET NAM') for direct container dispatch via Cat Lai Port (VNCLI).",
    gallery: [
      {
        url: "/images/editorial/vtgs-export-warehouse-forklift-cat-lai-dispatch.webp",
        alt: "Electric reach-truck forklift handling stacked blue-taped export cartons marked Tokyo Japan Made in Viet Nam inside VTGS warehouse",
        caption:
          "Step 04 — Direct factory container staging: lot-numbered double-wall export cartons palletized and handled by electric reach-truck 22 km from Cat Lai International Container Terminal (VNCLI).",
        locationTag: "VTGS DISPATCH BAY · CAT LAI CORRIDOR",
      },
      {
        url: "/images/editorial/asiafas-2026-b2b-rfq-swatch-signing-desk.webp",
        alt: "International B2B buyer signing swatch sample and RFQ counter-sample brief with VTGS merchandising specialist at exhibition counter",
        caption:
          "Step 01 & 02 — Structured RFQ onboarding: locking fabric codes, corporate colourblocking, embroidery/heat-transfer logo specs, and 5–7 calendar day counter-sample schedules.",
        locationTag: "B2B RFQ DESK · 5–7 DAY COUNTER-SAMPLE",
      },
      {
        url: "/images/editorial/vtgs-needle-free-cleanroom-japan-export-packing.webp",
        alt: "Isolated needle-free packing station loading polyethylene-lined export cartons with 100% Hashima scanned garments",
        caption:
          "Step 03 — Zero-defect export packing: inner polyethylene moisture liners and contract-indexed carton marks prepared directly at the Hashima isolation hatch.",
        locationTag: "VTGS ISOLATION PACKING · LOT DOSSIER",
      },
      {
        url: "/images/editorial/vtgs-global-b2b-export-delegation.webp",
        alt: "VINATEX VN (VTGS) export leadership and European B2B buyer partner at the 2026 Asia Fashion Vietnam Show convention hall",
        caption:
          "Long-term global B2B partnerships across Europe, Japan, North America, and the Middle East built on transparent direct-shipper accountability.",
        locationTag: "GLOBAL EXPORT · EU · US · JAPAN · GCC",
      },
    ],
    targetCategory: "rainwear",
    relatedStandardSlugs: ["en-343-weather", "en-iso-20471"],
    relatedSkus: ["WX-AP-RC401R", "WX-AP-RC401", "WX-AP-RF017"],
    highlights: [
      "Direct Export Shipper (VINATEX VN CO., LTD. · MST 0318920721)—zero trading middleman markup",
      "5–7 calendar day CAD maquette & physical pre-production counter-sample turnaround",
      "Preferential tariff origin dossiers: EUR.1 / REX (EU EVFTA), VJEPA / Form AJ (Japan), Form B (US)",
      "Flexible FOB Cat Lai (VNCLI), CIF destination port, or door-to-door DDP Incoterms® 2020",
    ],
    specMetrics: [
      { label: "COUNTER-SAMPLE", value: "5–7 Calendar Days" },
      { label: "PORT OF LOADING", value: "Cat Lai HCMC (VNCLI)" },
      { label: "INCOTERMS® 2020", value: "FOB · CIF · DDP" },
      { label: "ORIGIN DOSSIERS", value: "EUR.1 · VJEPA · Form B" },
    ],
    sections: [
      {
        heading: "Why Buying Direct from a Licensed Vietnam Export Manufacturer Protects Margin & Lead Time",
        paragraphs: [
          "Many overseas PPE portals operating out of Southeast Asia act purely as sourcing brokers—relaying tech packs across multiple unverified workshops without direct control over fabric dye lots, needle detection, or export customs filings. When a shipment faces customs origin verification or mid-production spec changes, delays compound rapidly.",
          "VINATEX VN CO., LTD. (VTGS) operates as a licensed Direct Export Shipper from its District 12 plant in Ho Chi Minh City, situated along the direct logistics corridor to Cat Lai International Port (VNCLI)—Vietnam's largest deep-sea container gateway with weekly direct sailings to Rotterdam, Antwerp, Hamburg, Le Havre, Tokyo, Osaka, Los Angeles, and Jebel Ali.",
        ],
      },
      {
        heading: "4-Milestone Execution: From 48-Hour Swatch Dispatch to 7-Day Physical Counter-Sample",
        paragraphs: [
          "Every international B2B inquiry follows a disciplined 4-gate merchandising timeline. Within 24–48 hours of receiving your RFQ SKU selection or private-label tech pack, our sourcing and merchandising desk dispatches physical TH- swatch hangers and confirms Incoterms® 2020 routing.",
          "Once fabric and corporate branding placements (high-density embroidery, FR reflective heat-transfer, or woven badges) are approved, our in-house CAD pattern room grades your regional sizing block and delivers a physical pre-production counter-sample in 5 to 7 calendar days—locking an immutable golden sample before bulk CNC cutting commences.",
        ],
      },
      {
        heading: "Unlocking Preferential Import Duties with EVFTA (EUR.1), Japan VJEPA & Full CQ Dossiers",
        paragraphs: [
          "For European Union and Japanese workwear importers, origin compliance directly impacts landed gross margin. Our export documentation team prepares complete preferential Certificate of Origin packages—including EUR.1 and REX declarations under the EU–Vietnam Free Trade Agreement (EVFTA), Form VJ / AJ under VJEPA for Japan, and Form B for North America—alongside Commercial Invoice, department-sorted Packing List, OEKO-TEX® 100 input records, and ISO 2859-1 (AQL 2.5) Lot CQ certificates.",
          "Add any combination of our 111 WORKX® models (MOQ: 300pcs per SKU) to the online B2B RFQ drawer, select FOB, CIF, or DDP with your destination port, and check the CO/CQ compliance box to receive an official factory quotation within 24 business hours.",
        ],
      },
    ],
    paragraphs: [
      "Operating as a licensed Direct Export Shipper just 22 km from Cat Lai Port (VNCLI) in Ho Chi Minh City, VINATEX VN (VTGS) removes trading-company middlemen from international PPE procurement.",
      "Our in-house CAD pattern room and sample cell deliver physical pre-production counter-samples in 5–7 calendar days, followed by 25–50 day automated bulk manufacturing and isolated moisture-lined export palletization.",
      "Every FOB, CIF, or DDP shipment (MOQ: 300pcs per SKU) is supported by preferential EVFTA EUR.1/REX, Japan VJEPA, or US Form B origin certificates and ISO 2859-1 (AQL 2.5) pre-shipment inspection dossiers.",
    ],
  },
];

export function findEditorialArticleBySlug(slug: string): EditorialArticle | undefined {
  return EDITORIAL_ARTICLES.find((article) => article.id === slug);
}

export const EU_SHOE_SIZE_CHART = [
  { eu: "34", mm: "220" },
  { eu: "35", mm: "225" },
  { eu: "36", mm: "230" },
  { eu: "37", mm: "235" },
  { eu: "38", mm: "240" },
  { eu: "39", mm: "245" },
  { eu: "40", mm: "250" },
  { eu: "41", mm: "255" },
  { eu: "42", mm: "260" },
  { eu: "43", mm: "265" },
  { eu: "44", mm: "270" },
  { eu: "45", mm: "275" },
  { eu: "46", mm: "280" },
  { eu: "47", mm: "285" },
] as const;

export const WORKWEAR_SIZE_CHART = [
  { size: "S", heightCm: "155–162", weightKg: "48–56", chestCm: "96–100", waistCm: "72–77" },
  { size: "M", heightCm: "162–168", weightKg: "56–64", chestCm: "100–104", waistCm: "77–82" },
  { size: "L", heightCm: "168–174", weightKg: "64–72", chestCm: "104–108", waistCm: "82–87" },
  { size: "XL", heightCm: "172–178", weightKg: "72–80", chestCm: "108–114", waistCm: "87–93" },
  { size: "2XL", heightCm: "176–182", weightKg: "80–88", chestCm: "114–120", waistCm: "93–99" },
  { size: "3XL", heightCm: "180–186", weightKg: "88–97", chestCm: "120–126", waistCm: "99–105" },
  { size: "4XL", heightCm: "183–192", weightKg: "97–110", chestCm: "126–134", waistCm: "105–113" },
] as const;
