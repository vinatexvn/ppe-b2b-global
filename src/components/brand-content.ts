import type { PpeCategory, PpeSku } from "@/data/ppe-schema";
import type { CertFilterId } from "./format";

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
 * MASCOT Workwear-inspired Protective Clothing technical collection series filters.
 */
export type WorkwearSubFilterId =
  | "ALL"
  | "FR_ARC"
  | "COVERALLS"
  | "WORK_SUITS"
  | "WINTER_PARKA"
  | "RAINWEAR"
  | "HIVIS_VESTS"
  | "CLEANROOM_MED"
  | "SHIRTS_BIBS";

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
    shortCode: "ALL 105",
    summary: "Complete VTGS factory-manufactured WORKX® technical apparel & fall-arrest range",
    matches: (p) => p.category === "protective_clothing",
  },
  {
    id: "FR_ARC",
    label: "Flame-Resistant & Arc",
    shortCode: "FR · CAT-2",
    summary: "EN ISO 11612, NFPA 2112, CAT-2 12 cal/cm² 88/12, 400 gsm Cotton FR & Meta-Aramid garments",
    matches: (p) =>
      p.category === "protective_clothing" &&
      (p.sku === "WX-CV-FR-01" ||
        p.sku === "WX-FR-HV-01" ||
        p.sku === "WX-TH-FR1" ||
        p.sku === "WX-TH-FR2" ||
        p.sku === "WX-AP-RC501" ||
        p.sku === "WX-AP-S18" ||
        p.sku === "WX-AP-T39" ||
        /^WX-AP-W?F/.test(p.sku)),
  },
  {
    id: "COVERALLS",
    label: "Industrial Coveralls",
    shortCode: "BOILER SUITS",
    summary: "One-piece mechanics, offshore Hi-Vis & TH-R-T761 spandex-stretch industrial coveralls",
    matches: (p) =>
      p.category === "protective_clothing" &&
      (/^WX-AP-WC/.test(p.sku) || p.sku === "WX-TH-T761" || p.sku === "WX-TH-T768"),
  },
  {
    id: "WORK_SUITS",
    label: "2-Piece Suits & Denim",
    shortCode: "FDI · DENIM",
    summary: "Two-piece FDI technician blousons, Japanese-spec antistatic sets & 11.5 oz welding denim",
    matches: (p) =>
      p.category === "protective_clothing" &&
      (/^WX-AP-WB/.test(p.sku) ||
        p.sku === "WX-WS-JP-01" ||
        p.sku === "WX-TH-NZ107" ||
        p.sku === "WX-AP-J06" ||
        p.sku === "WX-AP-J07"),
  },
  {
    id: "WINTER_PARKA",
    label: "300D Parkas & Cold-Room",
    shortCode: "EN 342 · 343",
    summary: "Seam-sealed 300D PU waterproof Hi-Vis insulated parkas & sub-zero cold-storage suits",
    matches: (p) => p.category === "protective_clothing" && /^WX-AP-P\d/.test(p.sku),
  },
  {
    id: "RAINWEAR",
    label: "Seam-Sealed Rainwear",
    shortCode: "HF-WELDED",
    summary: "High-frequency heat-welded PVC & stretch-PU waterproof industrial rain suits and coats",
    matches: (p) =>
      p.category === "protective_clothing" && /^WX-AP-RC/.test(p.sku) && p.sku !== "WX-AP-RC501",
  },
  {
    id: "HIVIS_VESTS",
    label: "Hi-Vis Vests & Harness",
    shortCode: "EN 20471",
    summary: "30 surveyor, mesh & prismatic safety vests, rigging tool vest & 5-point fall-arrest harness",
    matches: (p) =>
      p.category === "protective_clothing" &&
      (/^WX-AP-RF/.test(p.sku) || p.sku === "WX-AP-TV01" || p.sku === "WX-FA-HN-01"),
  },
  {
    id: "CLEANROOM_MED",
    label: "ESD Cleanroom & Medical",
    shortCode: "EN 1149 · LAB",
    summary: "Carbon-grid ESD cleanroom hooded system, TH-Y-MA3 healthcare scrubs, QC coats & SMS/SF",
    matches: (p) =>
      p.category === "protective_clothing" &&
      (p.sku === "WX-ESD-CS-01" ||
        p.sku === "WX-TH-MA3" ||
        p.sku === "WX-AP-J05" ||
        /^WX-AP-DC/.test(p.sku)),
  },
  {
    id: "SHIRTS_BIBS",
    label: "Bib Overalls, Shirts & Polos",
    shortCode: "SITE TOPS",
    summary: "600D-knee multi-pocket bib overalls, mining Hi-Vis shirts, birdseye tees, polos & chef coats",
    matches: (p) =>
      p.category === "protective_clothing" &&
      ((/^WX-AP-T1/.test(p.sku)) ||
        (/^WX-AP-S0/.test(p.sku)) ||
        (/^WX-AP-CH/.test(p.sku)) ||
        p.sku === "WX-PL-WK-01"),
  },
];

/**
 * Extracts a concise Strauss / MASCOT technical callout badge for the product card corner.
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
    if (sku === "WX-GL-CR-A6") return { label: "EN 388 4X43F · CUT A6", tone: "orange" };
    if (sku === "WX-GL-CH-03") return { label: "EN 374 TYPE A · CHEMICAL", tone: "emerald" };
    if (sku === "WX-GL-WL-04") return { label: "EN 12477 · WELDING LEATHER", tone: "amber" };
    return { label: "EN 388 · CRINKLE LATEX", tone: "sky" };
  }

  if (category === "head_protection") {
    if (sku === "WX-HH-FR-03") return { label: "THERMAL RESCUE · 440VAC", tone: "orange" };
    if (sku === "WX-HH-VN-02") return { label: "VENTED CROWN AIRFLOW", tone: "sky" };
    if (sku === "WX-HH-FB-04") return { label: "360° FULL-BRIM · CLASS E", tone: "amber" };
    return { label: "CLASS E · 440VAC HDPE", tone: "emerald" };
  }

  // Protective clothing badges
  if (sku === "WX-AP-F13" || sku === "WX-AP-F15") return { label: "INHERENT META-ARAMID FR", tone: "orange" };
  if (sku === "WX-AP-S18" || sku === "WX-AP-T39" || sku === "WX-AP-F12") {
    return { label: "CAT-2 · 12 CAL/CM² ARC", tone: "orange" };
  }
  if (sku === "WX-TH-FR2") return { label: "400 GSM HEAVY FOUNDRY FR", tone: "orange" };
  if (sku === "WX-CV-FR-01" || sku === "WX-FR-HV-01" || sku === "WX-TH-FR1" || /^WX-AP-WF/.test(sku)) {
    return { label: "EN ISO 11612 · NFPA 2112", tone: "orange" };
  }
  if (sku === "WX-FA-HN-01") return { label: "EN 361 · 5-PT FALL ARREST", tone: "amber" };
  if (sku === "WX-ESD-CS-01" || sku === "WX-WS-JP-01") return { label: "EN 1149-5 · CARBON ESD", tone: "sky" };
  if (/^WX-AP-P\d/.test(sku)) return { label: "300D SEAM-SEALED · EN 342", tone: "amber" };
  if (/^WX-AP-RC/.test(sku)) return { label: "EN 343 · 100% WATERPROOF", tone: "sky" };
  if (/^WX-AP-RF/.test(sku)) return { label: "EN ISO 20471 · HI-VIS", tone: "amber" };
  if (sku === "WX-TH-T761" || sku === "WX-TH-T768") return { label: "SPANDEX STRETCH TWILL", tone: "emerald" };
  if (sku === "WX-TH-NZ107") return { label: "11.5 OZ WELDING DENIM", tone: "dark" };
  return { label: "VTGS CNC V9E · AQL 2.5", tone: "dark" };
}

/**
 * MASCOT Workwear-style "Tested to Work by Industry" sector matrix.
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
      "Self-extinguishing inherent meta-aramid, 88/12 arc-rated coveralls, and TH-Y-FR1 antistatic turnout suits sewn with aramid thread, brass zippers, and 50 mm FR retroreflective tape.",
    featuredSku: "WX-FR-HV-01",
    image: "/images/products/wx-fr-hv-01-offshore-hi-vis-orange-fr-jacket-front.webp",
    targetCategory: "protective_clothing",
    targetWorkwearSub: "FR_ARC",
  },
  {
    id: "semiconductor-fdi",
    code: "SECTOR 02",
    title: "Semiconductor, Electronics & FDI Plants",
    environments: "Wafer Fabs · SMT Assembly · Precision Optics · Battery Gigafactories",
    standardsSummary: "EN 1149-5 ESD · JIS-Inspired Fit · EN ISO 20345 S1PS ESD",
    description:
      "5 mm conductive carbon-grid cleanroom coveralls & booties (WX-ESD-CS-01), TH-Y-321 Japanese-spec antistatic technician uniforms, and laceless ultralight ESD footwear.",
    featuredSku: "WX-ESD-CS-01",
    image: "/images/products/wx-esd-cs-01-carbon-grid-esd-cleanroom-hooded-suit-front.webp",
    targetCategory: "protective_clothing",
    targetWorkwearSub: "CLEANROOM_MED",
  },
  {
    id: "power-utilities-me",
    code: "SECTOR 03",
    title: "Power Grids, Substations & M&E Utilities",
    environments: "HV Substations · Grid Switching · Solar/Wind · Industrial M&E",
    standardsSummary: "ASTM F2413 EH (6kV–10kV) · EN 397 440Vac · ANSI Z89.1 Class E",
    description:
      "6 kV and 10 kV dielectric insulated safety boots (ZM732, ZM786, ZM791), Class E non-vented HDPE hard hats, and CAT-2 12 cal/cm² arc-flash utility shirts and trousers.",
    featuredSku: "WX-FW-ZM732",
    image: "/images/products/wx-fw-zm732-zm732-10kv-sand-nubuck-dielectric-safety-shoe.webp",
    targetCategory: "safety_footwear",
    targetFootwearSub: "DIELECTRIC_EH",
  },
  {
    id: "heavy-industry-welding",
    code: "SECTOR 04",
    title: "Heavy Engineering, Welding & Shipbuilding",
    environments: "Foundries · Structural Steel · Shipyards · Automotive Stamping",
    standardsSummary: "EN ISO 11611 Class 2 · EN 388 4X43F Cut A6 · EN 12477 Type A",
    description:
      "400 gsm heavy cotton foundry FR suits (TH-Y-FR2), 11.5 oz TH-Y-NZ107 welding denim, split-cowhide welding gauntlets, 13G HPPE Cut-A6 gloves, and HRO 300 °C rigger boots.",
    featuredSku: "WX-TH-NZ107",
    image: "/images/products/wx-th-nz107-th-y-nz107-11-5oz-heavy-welding-denim-suit.webp",
    targetCategory: "protective_clothing",
    targetWorkwearSub: "WORK_SUITS",
  },
  {
    id: "ports-aviation-coldchain",
    code: "SECTOR 05",
    title: "Ports, Highway, Aviation & Cold-Chain",
    environments: "Container Terminals · Ground Handling · Sub-Zero Cold Rooms",
    standardsSummary: "EN ISO 20471 Class 2/3 · EN 343 Class 3:1 · EN 342 · ANSI 107",
    description:
      "Hot-air seam-sealed 300D PU waterproof winter parkas, sub-zero quilted suits, HF-welded rainwear, and 30 multi-pocket surveyor & prismatic high-visibility vests.",
    featuredSku: "WX-AP-P03",
    image: "/images/products/wx-ap-p03-wx-p03-300d-pu-seam-sealed-hi-vis-yellow-insulated-bombe.webp",
    targetCategory: "protective_clothing",
    targetWorkwearSub: "WINTER_PARKA",
  },
  {
    id: "civil-construction-rigging",
    code: "SECTOR 06",
    title: "Civil Construction, Mining & Executive HSE",
    environments: "Infrastructure · Quarries · Tower Erection · Site Management",
    standardsSummary: "EN ISO 20345:2022 S3S/S1P · EN 361 Fall-Arrest · 600D Oxford",
    description:
      "High-cut full-grain rigging boots (ZMXF2002), 5-point dorsal D-ring fall-arrest harnesses, 600D-knee bib overalls, and top-grain cowhide Derby safety shoes for site directors.",
    featuredSku: "WX-FW-ZMXF2002",
    image: "/images/products/wx-fw-zmxf2002-zmxf2002-high-cut-full-grain-rigging-boot.webp",
    targetCategory: "safety_footwear",
    targetFootwearSub: "S3_BOOTS",
  },
];

/**
 * Engelbert Strauss-inspired 4-Core Safety Footwear Protection Architecture.
 */
export const FOOTWEAR_ANATOMY_LAYERS = [
  {
    step: "01",
    code: "200 J IMPACT SHIELD",
    title: "Wide-Last Composite & Steel Toe Architecture",
    detail:
      "200 Joule impact and 15 kN static compression toe caps engineered on ergonomic wide Asian/European industrial lasts—preventing forefoot pinch across 8–12 hour shifts.",
  },
  {
    step: "02",
    code: "4 OUTSOLE TECHNOLOGIES",
    title: "Anti-Perforation Midsole & Multi-Terrain Tread Systems",
    detail:
      "1,100 N nail-penetration barrier paired with 4 specialized sole systems: Desma PU/tendon-rubber, direct-injected dual-density PU/PU (DIP), ultralight high-rebound EVA/rubber, and 300 °C HRO solid nitrile rubber.",
  },
  {
    step: "03",
    code: "ESD & 6kV–10kV EH",
    title: "Semiconductor ESD Dissipation & Live-Line Dielectric Rating",
    detail:
      "Controlled electrostatic discharge (ESD) outsoles protecting sensitive SMT/wafer lines, alongside dedicated 6 kV (ZM761) and 10 kV (ZM732, ZM786, ZM791) dielectric models for M&E utilities.",
  },
  {
    step: "04",
    code: "BREATHABLE UPPERS",
    title: "Top-Grain Cowhide, Split Nubuck, Microfiber & 3D Flyknit",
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
    code: "300D PU OXFORD / HF-PVC",
    category: "All-Weather Hi-Vis & Rainwear",
    composition: "300D Fluorescent PU-Coated Oxford + Thermal Wadding · 3-Ply FR PVC",
    standards: "EN ISO 20471 Class 2/3 · EN 343 Class 3:1 · EN 342 Cold Room",
    performance: "Hot-air tape seam-sealing and needle-free high-frequency welding blocking wind and hydrostatic head.",
  },
  {
    code: "TH-Y-MA1 / TH-Y-MA3",
    category: "Healthcare & Pharma Twill",
    composition: "JT65/C35 2/2 & 3/1 Medical Twill (226–230 gsm) · T94/SP6 Stretch Scrub",
    standards: "OEKO-TEX® Standard 100 · 60 °C Clinical Wash · AATCC Antibacterial Option",
    performance: "Soft skin-contact handfeel, chlorine-resistant dye stability, and low particulate shedding.",
  },
] as const;

/**
 * VTGS Direct Garment Plant Capabilities (District 12, Ho Chi Minh City).
 */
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
    detail: "Select from 149 ready WORKX® SKUs or 32 stocked TH- functional fabrics; physical swatch hangers couriered via DHL/FedEx.",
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
