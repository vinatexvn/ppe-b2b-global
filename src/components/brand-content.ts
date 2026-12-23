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
 * MASCOT Workwear-inspired Technical Workwear series sub-filters (covering 100% of protective_clothing SKUs).
 */
export type WorkwearSubFilterId =
  | "ALL"
  | "COVERALLS"
  | "WORK_SUITS"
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
    label: "All Workwear Series",
    shortCode: "ALL 31",
    summary: "Complete VTGS factory-manufactured WORKX® technical coveralls, FDI suits, bibs & shirts",
    matches: (p) => p.category === "protective_clothing",
  },
  {
    id: "COVERALLS",
    label: "Industrial & Hi-Vis Coveralls",
    shortCode: "BOILER SUITS",
    summary: "One-piece mechanics, shipbuilding, mining & 50 mm reflective offshore coveralls",
    matches: (p) => p.category === "protective_clothing" && /^WX-AP-WC/.test(p.sku),
  },
  {
    id: "WORK_SUITS",
    label: "2-Piece FDI & Utility Suits",
    shortCode: "2-PC SETS",
    summary: "Two-piece FDI technician blousons, brass-snap utility jackets & reflective engineering suits",
    matches: (p) => p.category === "protective_clothing" && /^WX-AP-WB/.test(p.sku),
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
    label: "Site Shirts, Tees & Coats",
    shortCode: "SITE TOPS",
    summary: "Two-tone mining Hi-Vis shirts, birdseye mesh tees, shop coats & executive catering coats",
    matches: (p) => p.category === "protective_clothing" && /^WX-AP-(S0|J0|CH)/.test(p.sku),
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

  if (category === "flame_resistant") {
    if (sku === "WX-AP-F13" || sku === "WX-AP-F15") return { label: "INHERENT META-ARAMID FR", tone: "orange" };
    if (sku === "WX-AP-S18" || sku === "WX-AP-T39" || sku === "WX-AP-F12") {
      return { label: "CAT-2 · 12 CAL/CM² ARC", tone: "orange" };
    }
    if (sku === "WX-AP-RC501") return { label: "EN 14116 · FR RAINWEAR", tone: "amber" };
    return { label: "EN ISO 11612 · NFPA 2112", tone: "orange" };
  }

  if (category === "hi_vis_weatherwear") {
    if (/^WX-AP-P\d/.test(sku)) return { label: "300D SEAM-SEALED · EN 342", tone: "amber" };
    if (/^WX-AP-RC/.test(sku)) return { label: "EN 343 · SEAM-SEALED", tone: "sky" };
    return { label: "EN ISO 20471 · HI-VIS", tone: "emerald" };
  }

  if (/^WX-AP-T1/.test(sku)) return { label: "600D OXFORD · BIB OVERALL", tone: "amber" };
  if (/^WX-AP-WB/.test(sku)) return { label: "VTGS 2-PIECE · FDI SUIT", tone: "sky" };
  if (/^WX-AP-WC(23|30|48|52|55|66)/.test(sku)) return { label: "HI-VIS REFLECTIVE COVERALL", tone: "orange" };
  return { label: "VTGS CNC V9E · AQL 2.5", tone: "dark" };
}

/**
 * MASCOT Workwear-inspired Kinetic Hero Stage Slides (4 auto-cycling engineering showcases).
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
    tabTitle: "Technical Workwear",
    tabSub: "CNC V9E · 31 Styles",
    eyebrow: "TESTED TO WORK® · VTGS AUTOMATED GARMENT PLANT",
    headlineAccent: "Technical Workwear",
    summary:
      "Cut on CNC V9E vacuum tables (< 1.0 mm tolerance) with programmable template stitching, 600D Oxford knee reinforcement, double-needle felled seams, and 100% conveyor needle detection.",
    telemetryTag: "MOQ: 300PCS · EN ISO 13688 · AQL 2.5",
    targetCategory: "protective_clothing",
    primarySku: "WX-AP-WC30",
    secondarySkus: ["WX-AP-T13", "WX-AP-WB11"],
  },
  {
    id: "footwear",
    indexLabel: "02",
    tabTitle: "Safety Footwear",
    tabSub: "EN 20345 · 36 Models",
    eyebrow: "200 J COMPOSITE/STEEL TOE · 6kV–10kV DIELECTRIC · ESD",
    headlineAccent: "Safety Footwear",
    summary:
      "36 studio-engineered industrial, rigging, ESD semiconductor, 10 kV substation dielectric, and Executive top-grain cowhide Derby safety shoe models graded across EU 34–47.",
    telemetryTag: "MOQ: 300PCS · EN ISO 20345:2022 · ASTM F2413",
    targetCategory: "safety_footwear",
    primarySku: "WX-FW-ZM732",
    secondarySkus: ["WX-FW-ZMXF2002", "WX-FW-ZM761"],
  },
  {
    id: "flame-resistant",
    indexLabel: "03",
    tabTitle: "Flame-Retardant & Arc",
    tabSub: "NFPA 2112 · CAT-2",
    eyebrow: "INHERENT META-ARAMID & 88/12 ARC-FLASH PROTECTION",
    headlineAccent: "Flame-Retardant Systems",
    summary:
      "Self-extinguishing offshore, petrochemical, and utility arc-flash coveralls, shirts, and trousers sewn with para-aramid thread, two-way brass zippers, and 50 mm FR reflective trim.",
    telemetryTag: "MOQ: 300PCS · EN ISO 11612 · ATPV 12 CAL/CM²",
    targetCategory: "flame_resistant",
    primarySku: "WX-CV-FR-01",
    secondarySkus: ["WX-AP-F12", "WX-AP-S18"],
  },
  {
    id: "hi-vis-weather",
    indexLabel: "04",
    tabTitle: "Hi-Vis & Weatherwear",
    tabSub: "300D · EN 20471 / 343",
    eyebrow: "HOT-AIR SEAM-SEALED 300D PARKAS, RAINWEAR & 26 VESTS",
    headlineAccent: "All-Weather Hi-Vis",
    summary:
      "Fluorescent 300D PU-coated waterproof insulated bomber jackets, sub-zero EN 342 cold-storage suits, stretch-PU taped rainwear, and 26 EN ISO 20471 surveyor and engineer vests.",
    telemetryTag: "MOQ: 300PCS · EN ISO 20471 · EN 343 CLASS 3:1",
    targetCategory: "hi_vis_weatherwear",
    primarySku: "WX-AP-P03",
    secondarySkus: ["WX-AP-P11", "WX-AP-RF017"],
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
    targetCategory: "flame_resistant",
  },
  {
    id: "semiconductor-fdi",
    code: "SECTOR 02",
    title: "Semiconductor, Electronics & FDI Plants",
    environments: "Wafer Fabs · SMT Assembly · Precision Optics · Battery Gigafactories",
    standardsSummary: "EN ISO 20345 S1PS ESD · Breathable 3D Mesh · Clean FDI Suits",
    description:
      "Ultralight ESD-dissipative Flyknit, microfiber, and suede safety sneakers paired with concealed-placket two-piece FDI technician blouson and trouser sets.",
    featuredSku: "WX-FW-ZM080",
    image: mustSkuImage("WX-FW-ZM080"),
    targetCategory: "safety_footwear",
    targetFootwearSub: "SPORT_ESD",
  },
  {
    id: "power-utilities-me",
    code: "SECTOR 03",
    title: "Power Grids, Substations & M&E Utilities",
    environments: "HV Substations · Grid Switching · Solar/Wind · Industrial M&E",
    standardsSummary: "ASTM F2413 EH (6kV–10kV) · CAT-2 12 cal/cm² Arc · Hi-Vis Suits",
    description:
      "6 kV and 10 kV dielectric insulated safety footwear (ZM732, ZM786, ZM791) alongside CAT-2 12 cal/cm² arc-flash utility shirts and trousers (WX-AP-S18, WX-AP-T39).",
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
    standardsSummary: "EN ISO 11611 Class 1 · EN ISO 11612 · HRO 300 °C Outsole",
    description:
      "280 gsm inherent FR coveralls (WX-CV-FR-01), metal-zip shipbuilding rigging coveralls, and mid-cut embossed full-grain leather foundry boots.",
    featuredSku: "WX-CV-FR-01",
    image: mustSkuImage("WX-CV-FR-01"),
    targetCategory: "flame_resistant",
  },
  {
    id: "ports-aviation-coldchain",
    code: "SECTOR 05",
    title: "Ports, Highway, Aviation & Cold-Chain",
    environments: "Container Terminals · Ground Handling · Sub-Zero Cold Rooms",
    standardsSummary: "EN ISO 20471 Class 2/3 · EN 343 Class 3:1 · EN 342 · ANSI 107",
    description:
      "Hot-air seam-sealed 300D PU waterproof winter parkas, sub-zero quilted suits, stretch-PU taped rainwear, and 26 surveyor and roadway high-visibility vests.",
    featuredSku: "WX-AP-P03",
    image: mustSkuImage("WX-AP-P03"),
    targetCategory: "hi_vis_weatherwear",
  },
  {
    id: "civil-construction-rigging",
    code: "SECTOR 06",
    title: "Civil Construction, Mining & Executive HSE",
    environments: "Infrastructure · Quarries · Tower Erection · Site Management",
    standardsSummary: "EN ISO 20345:2022 S3S/S1P · 600D Oxford · Executive Cowhide",
    description:
      "8-inch high-cut full-grain rigging boots (ZMXF2002), two-tone mining coveralls, 600D-knee bib overalls, and top-grain cowhide Derby safety shoes for site directors.",
    featuredSku: "WX-FW-ZMXF2002",
    image: mustSkuImage("WX-FW-ZMXF2002"),
    targetCategory: "safety_footwear",
    targetFootwearSub: "S3_BOOTS",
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
 * Editorial Content Articles & Trade Exhibition Stories.
 * Exclusively uses real trade-show & buyer photography from /images/editorial/ (sourced from Triển Lãm),
 * kept 100% separate from WORKX® Profile Catalog product SKU imagery.
 */
export interface EditorialArticle {
  readonly id: string;
  readonly badge: string;
  readonly dateLabel: string;
  readonly readTime: string;
  readonly title: string;
  readonly excerpt: string;
  readonly image: `/images/editorial/${string}.webp`;
  readonly imageAlt: string;
  readonly targetCategory: PpeCategory;
  readonly highlights: readonly string[];
  readonly paragraphs: readonly string[];
}

export const EDITORIAL_ARTICLES: readonly EditorialArticle[] = [
  {
    id: "asiafas-2026-european-fr-inspection",
    badge: "TRADE EXHIBITION · ASIAFAS 2026",
    dateLabel: "December 2026 · Ho Chi Minh City",
    readTime: "4 min read",
    title:
      "European Procurement Buyers Inspect WORKX® Offshore FR & Arc-Flash Systems at ASIAFAS 2026",
    excerpt:
      "International HSE and workwear buyers evaluated para-aramid seam construction, concealed spark-guarded brass plackets, and 50 mm FR retroreflective bands live at our Ho Chi Minh City exhibition stand.",
    image: "/images/editorial/european-buyer-fr-turnout-inspection.webp",
    imageAlt:
      "European B2B procurement buyer inspecting the storm placket and reflective trim of a WORKX fluorescent orange flame-resistant turnout suit",
    targetCategory: "flame_resistant",
    highlights: [
      "EN ISO 11612 & NFPA 2112 flame-retardant construction with para-aramid thread",
      "Two-way spark-guarded brass zippers beneath double storm plackets",
      "MOQ: 300pcs per SKU with mixed EU / US / Asian sizing blocks",
    ],
    paragraphs: [
      "During the 2026 Asia Fashion (Vietnam) Show in Ho Chi Minh City, European industrial distributors and HSE procurement specialists conducted hands-on garment tear-down inspections of the WORKX® offshore flame-retardant and CAT-2 arc-flash range.",
      "Buyers focused specifically on high-stress seam integrity—examining double-needle felled leg seams sewn with heat-resistant para-aramid thread, concealed brass zipper plackets that prevent metal-to-skin thermal conduction, and 50 mm industrial-laundry-rated FR retroreflective trim.",
      "Every WORKX® flame-retardant style is cut directly on CNC V9E automated tables at the VINATEX VN (VTGS) District 12 plant and passes 100% conveyor needle detection prior to export under FOB, CIF, or DDP Incoterms (MOQ: 300pcs).",
    ],
  },
  {
    id: "booth-m01-th-functional-textiles",
    badge: "TEXTILE LAB · BOOTH M-01",
    dateLabel: "December 2026 · Material Science",
    readTime: "5 min read",
    title:
      "Inside Booth M-01: How 32 Proprietary TH- Functional Fabrics Guarantee Multi-Year Shade Continuity",
    excerpt:
      "Explore how our in-house TH- textile archive eliminates dye-lot drift across flame-retardant, conductive carbon-grid ESD, medical twill, and 70+ stocked industrial khaki colourways.",
    image: "/images/editorial/asiafas-2026-booth-m01-international-buyer.webp",
    imageAlt:
      "International B2B partner standing inside Booth M-01 at the 2026 Asia Fashion Vietnam Show alongside functional textile swatches and ESD cleanroom garments",
    targetCategory: "protective_clothing",
    highlights: [
      "32 standardized TH- textile specifications with OEKO-TEX® Standard 100 dossiers",
      "5 mm permanent carbon-grid ESD (EN 1149-5) & C98/ESD2 antistatic FR weaves",
      "Physical DHL/FedEx swatch hangers dispatched within 24–48 hours",
    ],
    paragraphs: [
      "For multi-site corporate uniform and PPE programmes, fabric shade consistency between year-one deployment and year-three replenishment orders is critical. At Booth M-01, VTGS presented its physical 32-code TH- functional fabric library.",
      "Spanning 195–280 gsm heavy industrial twills across 70+ stocked colourways, 5 mm conductive carbon-filament ESD cleanroom fabrics, and 270–400 gsm flame-retardant weaves, each fabric code is locked to strict ISO 13934-1 tensile and ISO 105-C06 60–75 °C wash-fastness benchmarks.",
      "B2B buyers can pair any TH- functional fabric directly with our 111 WORKX® garment and safety footwear models or commission custom corporate colourblocking starting at MOQ: 300pcs.",
    ],
  },
  {
    id: "vtgs-merchandising-oem-consultation",
    badge: "OEM & MERCHANDISING DESK",
    dateLabel: "December 2026 · Supply Chain",
    readTime: "4 min read",
    title:
      "From Swatch Hanger to Cat Lai Port (VNCLI): Inside the VTGS Direct Factory B2B Workflow",
    excerpt:
      "Meet the VTGS executive and merchandising team coordinating 5–7 day CAD counter-samples, automated seam-sealing, and EUR.1 / VJEPA export compliance dossiers.",
    image: "/images/editorial/vtgs-workx-team-european-buyer-consultation.webp",
    imageAlt:
      "VINATEX VN (VTGS) leadership and merchandising specialists consulting with a European buyer beside WORKX offshore FR and high-visibility garments",
    targetCategory: "hi_vis_weatherwear",
    highlights: [
      "5–7 calendar day CAD maquette & physical pre-production counter-sample",
      "In-house hot-air PU tape seam-sealing & automated thermal wadding quilting",
      "ISO 2859-1 (AQL 2.5) pre-shipment inspection & full C/O + CQ export pack",
    ],
    paragraphs: [
      "Working directly with an automated garment manufacturer removes trading-company communication delays and hidden margin layers. At our exhibition consultation desk and District 12 showroom, buyers review stitch density, reflective tape grades, and sizing blocks directly with VTGS merchandisers.",
      "Once a buyer selects a WORKX® base model or submits a private-label tech pack, our pattern room grades EU, US, or Japanese fit blocks and produces a physical counter-sample in 5 to 7 calendar days.",
      "Bulk production runs through CNC V9E cutting, programmable template sewing, hot-air seam-sealing for EN 343 foul-weather parkas, and 100% conveyor needle detection before container stuffing at Cat Lai Port (VNCLI).",
    ],
  },
  {
    id: "global-b2b-export-partnerships-2027",
    badge: "GLOBAL B2B PARTNERSHIPS",
    dateLabel: "December 2026 · Export Strategy",
    readTime: "3 min read",
    title:
      "Expanding Direct Vietnam PPE & Workwear Supply Across European, US & Japanese Industrial Buyers",
    excerpt:
      "VINATEX VN (VTGS) strengthens long-term distributor alliances with unified MOQ: 300pcs ordering, EVFTA EUR.1 / VJEPA tariff documentation, and coordinated head-to-toe WORKX® collections.",
    image: "/images/editorial/vtgs-global-b2b-export-delegation.webp",
    imageAlt:
      "VTGS export leadership and international B2B buyer delegation on the main convention floor of the 2026 Asia Fashion Vietnam Show",
    targetCategory: "safety_footwear",
    highlights: [
      "Unified MOQ: 300pcs per SKU across all 111 WORKX® footwear & garment models",
      "EVFTA (EUR.1 / REX), Japan VJEPA, and US Form B origin documentation",
      "Flexible LCL & FCL consolidation under FOB, CIF, or DDP Incoterms® 2020",
    ],
    paragraphs: [
      "International PPE distributors increasingly seek agile Vietnam manufacturing partners capable of consolidating technical workwear, flame-retardant outerwear, high-visibility vests, and EN ISO 20345 safety footwear on a single export bill of lading.",
      "By standardizing our export minimum order quantity at MOQ: 300pcs per SKU—with free size and colourway mixing within each model—VTGS enables regional distributors and corporate buyers to launch multi-category WORKX® programmes without excess inventory risk.",
      "Submit your SKU list via our online B2B RFQ desk to receive a tailored FOB, CIF, or DDP quotation and compliance dossier within 24 business hours.",
    ],
  },
];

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
