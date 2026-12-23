/**
 * Public B2B PPE & Industrial Workwear Export Catalogue — VINATEX VN CO., LTD. (VTGS).
 *
 * Prices are PUBLIC LIST PRICES in USD cents (integers, no floating point),
 * ex-works Ho Chi Minh City, before freight, duties and taxes.
 * Never store internal cost, margin or raw supplier names in this file.
 */

export type CurrencyCode = "USD";

export type PpeCategory =
  | "safety_footwear"
  | "hand_protection"
  | "protective_clothing"
  | "head_protection";

export type UnitOfMeasure = "pair" | "piece";

export type StandardBody = "EN ISO" | "EN" | "ANSI/ISEA" | "ASTM" | "NFPA";

export interface StandardRef {
  readonly body: StandardBody;
  /** Standard number and edition, e.g. "20345:2022". */
  readonly code: string;
  /** Marking or performance level, e.g. "S3S SR FO". */
  readonly rating?: string;
}

export interface PriceTier {
  /** Smallest order quantity (inclusive) that gets this price. */
  readonly minQty: number;
  /** Unit price in minor units (US cents). */
  readonly unitPriceCents: number;
}

export interface ProductImage {
  /** Served from /public/images/products with SKU-matched SEO filename. */
  readonly url: `/images/products/${string}.jpg`;
  /** Descriptive technical alt text for accessibility and image search indexing. */
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface PpeSku {
  readonly sku: string;
  readonly name: string;
  readonly category: PpeCategory;
  readonly description: string;
  readonly standards: readonly StandardRef[];
  readonly uom: UnitOfMeasure;
  /** Minimum order quantity per SKU: all sizes and colours of the SKU in one RFQ added together. */
  readonly moq: number;
  /** Every line quantity must be a multiple of this (pack or carton size). */
  readonly orderIncrement: number;
  readonly sizes: readonly string[];
  readonly colors: readonly string[];
  readonly leadTimeDays: number;
  readonly currency: CurrencyCode;
  readonly priceVisibility: "public_list";
  /** Ascending by minQty; the first tier starts at the MOQ. The tier is chosen on the SKU total. */
  readonly priceTiers: readonly PriceTier[];
  /** Real product photographs (primary image first, followed by alternate angles/variants). */
  readonly images: readonly [ProductImage, ...ProductImage[]];
  /** Served from /public/datasheets. */
  readonly datasheetUrl: `/datasheets/${string}.pdf`;
}

const EU_SHOE_SIZES = ["38", "39", "40", "41", "42", "43", "44", "45", "46", "47"] as const;
const APPAREL_SIZES = ["S", "M", "L", "XL", "2XL", "3XL", "4XL"] as const;

export const CATALOGUE = [
  {
    sku: "WX-SB-S3-01",
    name: "VTGS S3S Composite-Toe Full-Grain Leather Safety Boot",
    category: "safety_footwear",
    description:
      "Mid-cut embossed water-repellent full-grain leather safety boot engineered for heavy manufacturing, petrochemical maintenance, and civil engineering. Features a 200 J metal-free composite toe cap, non-metallic anti-perforation midsole, moisture-wicking 3D air-mesh lining, and fuel-oil-resistant dual-density PU/nitrile rubber outsole rated for 300 °C HRO contact heat.",
    standards: [
      { body: "EN ISO", code: "20345:2022", rating: "S3S SR FO" },
      { body: "ASTM", code: "F2413-18", rating: "M/I/75 C/75 EH" },
    ],
    uom: "pair",
    moq: 200,
    orderIncrement: 10,
    sizes: EU_SHOE_SIZES,
    colors: ["Black"],
    leadTimeDays: 45,
    currency: "USD",
    priceVisibility: "public_list",
    priceTiers: [
      { minQty: 200, unitPriceCents: 2450 },
      { minQty: 500, unitPriceCents: 2280 },
      { minQty: 1000, unitPriceCents: 2140 },
      { minQty: 3000, unitPriceCents: 1990 },
    ],
    images: [
      {
        url: "/images/products/wx-sb-s3-01-s3s-composite-toe-safety-boot-side.jpg",
        alt: "VTGS WX-SB-S3-01 black mid-cut full-grain leather S3S composite-toe safety boot, lateral profile",
        width: 1080,
        height: 810,
      },
      {
        url: "/images/products/wx-sb-s3-01-s3s-composite-toe-safety-boot-ankle.jpg",
        alt: "VTGS WX-SB-S3-01 reinforced ankle-collar leather safety boot with slip-resistant lugged outsole",
        width: 1080,
        height: 810,
      },
      {
        url: "/images/products/wx-sb-s3-01-s3s-high-cut-rigger-boot-variant.jpg",
        alt: "VTGS WX-SB-S3-01 high-cut full-grain leather industrial boot configuration with heat-resistant rubber sole",
        width: 1080,
        height: 810,
      },
    ],
    datasheetUrl: "/datasheets/WX-SB-S3-01.pdf",
  },
  {
    sku: "WX-SB-EH-02",
    name: "VTGS Electrical-Hazard & Nubuck Industrial Safety Boot",
    category: "safety_footwear",
    description:
      "Multi-environment industrial safety footwear combining split nubuck and high-tenacity Oxford uppers (or embossed grain leather on the 10 kV dielectric configuration) with direct-injection dual-density PU/PU shock-absorbing outsoles, 200 J impact toe protection, puncture-resistant midsole, and ESD / electrical-hazard protection for M&E utilities, semiconductor plants, and logistics hubs.",
    standards: [
      { body: "EN ISO", code: "20345:2022", rating: "S3 SR FO" },
      { body: "ASTM", code: "F2413-18", rating: "M/I/75 C/75 EH" },
    ],
    uom: "pair",
    moq: 200,
    orderIncrement: 10,
    sizes: EU_SHOE_SIZES,
    colors: ["Sand Nubuck", "Black/Red", "Olive Suede"],
    leadTimeDays: 40,
    currency: "USD",
    priceVisibility: "public_list",
    priceTiers: [
      { minQty: 200, unitPriceCents: 2350 },
      { minQty: 500, unitPriceCents: 2190 },
      { minQty: 1000, unitPriceCents: 2050 },
      { minQty: 3000, unitPriceCents: 1910 },
    ],
    images: [
      {
        url: "/images/products/wx-sb-eh-02-sand-nubuck-oxford-safety-boot.jpg",
        alt: "VTGS WX-SB-EH-02 sand nubuck and Oxford mid-cut industrial safety boot with scuff-cap toe bumper",
        width: 1080,
        height: 810,
      },
      {
        url: "/images/products/wx-sb-eh-02-10kv-dielectric-safety-shoe-black.jpg",
        alt: "VTGS WX-SB-EH-02 black embossed grain leather 10 kV electrical-hazard low-cut safety shoe with red stitching",
        width: 1080,
        height: 810,
      },
      {
        url: "/images/products/wx-sb-eh-02-olive-suede-mid-cut-safety-boot.jpg",
        alt: "VTGS WX-SB-EH-02 olive suede mid-cut industrial safety boot with dual-density PU outsole",
        width: 1080,
        height: 810,
      },
    ],
    datasheetUrl: "/datasheets/WX-SB-EH-02.pdf",
  },
  {
    sku: "WX-GL-CR-A6",
    name: "VTGS Cut-Level A6 Sandy-Nitrile 13G HPPE Work Glove",
    category: "hand_protection",
    description:
      "Seamless 13-gauge high-performance polyethylene (HPPE) and glass-fibre cut-resistant liner dipped with micro-sandy nitrile foam across the palm and fingers for secure grip on oiled stamped metal, automotive assemblies, and precision sheet glass. Equipped with reinforced thumb crotch, colour-coded knit wrist cuff, and capacitive touchscreen fingertips.",
    standards: [
      { body: "EN ISO", code: "21420:2020" },
      { body: "EN", code: "388:2016+A1:2018", rating: "4X43F" },
      { body: "ANSI/ISEA", code: "105-2016", rating: "Cut A6" },
    ],
    uom: "pair",
    moq: 1200,
    orderIncrement: 12,
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["Grey/Black"],
    leadTimeDays: 35,
    currency: "USD",
    priceVisibility: "public_list",
    priceTiers: [
      { minQty: 1200, unitPriceCents: 285 },
      { minQty: 3600, unitPriceCents: 255 },
      { minQty: 12000, unitPriceCents: 230 },
    ],
    images: [
      {
        url: "/images/products/wx-gl-cr-a6-hppe-sandy-nitrile-cut-resistant-gloves.jpg",
        alt: "VTGS WX-GL-CR-A6 13-gauge HPPE knit cut-resistant industrial gloves with black sandy nitrile palm coating",
        width: 1080,
        height: 810,
      },
      {
        url: "/images/products/wx-gl-cr-a6-industrial-nitrile-coated-glove-rack.jpg",
        alt: "VTGS WX-GL-CR-A6 EN 388 4X43F and ANSI Cut A6 mechanical protection glove assortment on trade display rack",
        width: 1080,
        height: 810,
      },
    ],
    datasheetUrl: "/datasheets/WX-GL-CR-A6.pdf",
  },
  {
    sku: "WX-CV-FR-01",
    name: "VTGS 280 gsm Inherent Flame-Resistant Coverall",
    category: "protective_clothing",
    description:
      "Heavy-duty 280 gsm inherent flame-resistant twill coverall cut on automated CNC V9E equipment at our Ho Chi Minh City garment plant. Constructed with aramid sewing thread, concealed two-way brass zipper beneath a protective storm flap, 50 mm FR retroreflective bands across shoulders, sleeves and legs, action-back elastication, knee-pad pockets, and 75 °C industrial laundry durability.",
    standards: [
      { body: "EN ISO", code: "13688:2013+A1:2021" },
      { body: "EN ISO", code: "11612:2015", rating: "A1 B1 C1 E1 F1" },
      { body: "EN ISO", code: "11611:2015", rating: "Class 1 A1" },
      { body: "NFPA", code: "2112:2018" },
    ],
    uom: "piece",
    moq: 300,
    orderIncrement: 1,
    sizes: APPAREL_SIZES,
    colors: ["Navy", "Royal Blue"],
    leadTimeDays: 50,
    currency: "USD",
    priceVisibility: "public_list",
    priceTiers: [
      { minQty: 300, unitPriceCents: 3800 },
      { minQty: 600, unitPriceCents: 3550 },
      { minQty: 1200, unitPriceCents: 3320 },
    ],
    images: [
      {
        url: "/images/products/wx-cv-fr-01-navy-inherent-fr-coverall-front.jpg",
        alt: "VTGS WX-CV-FR-01 dark navy 280 gsm inherent flame-resistant industrial coverall with 50 mm FR reflective tape",
        width: 1080,
        height: 810,
      },
      {
        url: "/images/products/wx-cv-fr-01-royal-blue-inherent-fr-coverall.jpg",
        alt: "VTGS WX-CV-FR-01 royal blue EN ISO 11612 and NFPA 2112 flame-resistant coverall front studio view",
        width: 1080,
        height: 810,
      },
      {
        url: "/images/products/wx-cv-fr-01-twin-band-fr-reflective-coverall.jpg",
        alt: "VTGS WX-CV-FR-01 navy flame-resistant boiler suit with double-band reflective sleeve and leg trim",
        width: 1080,
        height: 810,
      },
    ],
    datasheetUrl: "/datasheets/WX-CV-FR-01.pdf",
  },
  {
    sku: "WX-FR-ARC-02",
    name: "VTGS CAT-2 12 cal/cm² Arc-Flash & Offshore FR Workwear",
    category: "protective_clothing",
    description:
      "88% cotton / 12% high-tenacity nylon flame-resistant offshore and electrical-utility garment system engineered for flash-fire, substation switching, and petrochemical turnaround crews. Sewn with aramid bar-tacked stress points, spark-guarded metal closures, stand-up throat collar, 50 mm FR reflective visibility trim, and 100% conveyor needle-detection QC.",
    standards: [
      { body: "EN ISO", code: "11612:2015", rating: "A1 B1 C1" },
      { body: "EN", code: "1149-5:2018", rating: "Electrostatic" },
      { body: "NFPA", code: "2112:2018" },
      { body: "ASTM", code: "F1506-20a", rating: "CAT 2 · 12 cal/cm²" },
    ],
    uom: "piece",
    moq: 300,
    orderIncrement: 5,
    sizes: APPAREL_SIZES,
    colors: ["Offshore Orange", "Slate Navy"],
    leadTimeDays: 45,
    currency: "USD",
    priceVisibility: "public_list",
    priceTiers: [
      { minQty: 300, unitPriceCents: 3650 },
      { minQty: 600, unitPriceCents: 3420 },
      { minQty: 1200, unitPriceCents: 3190 },
    ],
    images: [
      {
        url: "/images/products/wx-fr-arc-02-offshore-orange-fr-coverall-studio.jpg",
        alt: "VTGS WX-FR-ARC-02 offshore orange 88/12 flame-resistant coverall with 50 mm FR reflective bands",
        width: 1080,
        height: 810,
      },
      {
        url: "/images/products/wx-fr-arc-02-hi-vis-orange-fr-suit-exhibition.jpg",
        alt: "VTGS WX-FR-ARC-02 high-visibility orange flame-resistant two-piece offshore jacket on trade exhibition mannequin",
        width: 1080,
        height: 810,
      },
      {
        url: "/images/products/wx-fr-arc-02-cat2-12cal-arc-flash-shirt-navy.jpg",
        alt: "VTGS WX-FR-ARC-02 slate navy CAT-2 12 cal/cm2 arc-flash flame-resistant utility shirt",
        width: 1080,
        height: 810,
      },
    ],
    datasheetUrl: "/datasheets/WX-FR-ARC-02.pdf",
  },
  {
    sku: "WX-PK-HV-01",
    name: "VTGS High-Visibility 300D Waterproof Insulated Parka",
    category: "protective_clothing",
    description:
      "All-weather 300D PU-coated fluorescent Oxford winter parka and bomber series manufactured with hot-air seam-sealing and automated thermal wadding quilting at VTGS. Includes 50 mm high-gain retroreflective torso, shoulder and sleeve bands, fleece-lined wind collar, detachable storm hood, dual-layer snap storm placket, and soil-shielding contrast cuffs.",
    standards: [
      { body: "EN ISO", code: "20471:2013+A1:2016", rating: "Class 3" },
      { body: "EN", code: "343:2019", rating: "Class 3:1" },
      { body: "EN", code: "342:2017" },
      { body: "ANSI/ISEA", code: "107-2020", rating: "Type R, Class 3" },
    ],
    uom: "piece",
    moq: 300,
    orderIncrement: 5,
    sizes: APPAREL_SIZES,
    colors: ["Hi-Vis Yellow/Navy", "Hi-Vis Orange", "Hi-Vis Orange/Black"],
    leadTimeDays: 45,
    currency: "USD",
    priceVisibility: "public_list",
    priceTiers: [
      { minQty: 300, unitPriceCents: 2950 },
      { minQty: 600, unitPriceCents: 2740 },
      { minQty: 1200, unitPriceCents: 2520 },
    ],
    images: [
      {
        url: "/images/products/wx-pk-hv-01-hi-vis-yellow-300d-insulated-parka.jpg",
        alt: "VTGS WX-PK-HV-01 high-visibility fluorescent yellow 300D PU waterproof insulated bomber jacket",
        width: 1080,
        height: 810,
      },
      {
        url: "/images/products/wx-pk-hv-01-hi-vis-orange-weatherproof-parka.jpg",
        alt: "VTGS WX-PK-HV-01 high-visibility orange waterproof thermal parka with storm-flap cargo pockets",
        width: 1080,
        height: 810,
      },
      {
        url: "/images/products/wx-pk-hv-01-two-tone-orange-black-parka.jpg",
        alt: "VTGS WX-PK-HV-01 two-tone fluorescent orange and black 300D Oxford cold-storage parka",
        width: 1080,
        height: 810,
      },
    ],
    datasheetUrl: "/datasheets/WX-PK-HV-01.pdf",
  },
  {
    sku: "WX-HV-VS-01",
    name: "VTGS High-Visibility Multi-Pocket Engineer Safety Vest",
    category: "protective_clothing",
    description:
      "120 gsm warp-knit and heavy Oxford polyester executive surveyor and HSE supervisor vest engineered for port terminals, airport ground crews, rail infrastructure, and Japanese/EU construction contractors. Equipped with heavy-duty front zipper, 50 mm retroreflective tape over high-contrast trim, clear ID badge holder, radio mic tab, and 4 gusseted utility pockets.",
    standards: [
      { body: "EN ISO", code: "20471:2013+A1:2016", rating: "Class 2" },
      { body: "EN ISO", code: "13688:2013+A1:2021" },
      { body: "ANSI/ISEA", code: "107-2020", rating: "Type R, Class 2" },
    ],
    uom: "piece",
    moq: 500,
    orderIncrement: 10,
    sizes: APPAREL_SIZES,
    colors: ["Hi-Vis Yellow/Orange", "Hi-Vis Yellow/Black", "Navy/Yellow Supervisor"],
    leadTimeDays: 25,
    currency: "USD",
    priceVisibility: "public_list",
    priceTiers: [
      { minQty: 500, unitPriceCents: 490 },
      { minQty: 1500, unitPriceCents: 430 },
      { minQty: 5000, unitPriceCents: 380 },
    ],
    images: [
      {
        url: "/images/products/wx-hv-vs-01-two-tone-hi-vis-engineer-vest.jpg",
        alt: "VTGS WX-HV-VS-01 high-visibility lime-yellow and orange contrast engineer safety vest",
        width: 1080,
        height: 810,
      },
      {
        url: "/images/products/wx-hv-vs-01-contrast-multi-pocket-surveyor-vest.jpg",
        alt: "VTGS WX-HV-VS-01 multi-pocket surveyor vest with black soil-resistant lower body and ID holder",
        width: 1080,
        height: 810,
      },
      {
        url: "/images/products/wx-hv-vs-01-supervisor-cargo-safety-vest.jpg",
        alt: "VTGS WX-HV-VS-01 HSE supervisor high-visibility vest with breathable mesh shoulders and 4 cargo pockets",
        width: 1080,
        height: 810,
      },
    ],
    datasheetUrl: "/datasheets/WX-HV-VS-01.pdf",
  },
  {
    sku: "WX-HH-E-01",
    name: "VTGS Class E Dielectric Non-Vented HDPE Hard Hat",
    category: "head_protection",
    description:
      "Injection-moulded high-density polyethylene (HDPE) non-vented electrical safety helmet with reinforced crown impact ribs, 6-point woven textile shock-absorbing suspension, glove-friendly wheel-ratchet headband (52–63 cm), replaceable sweatband, and universal 30 mm Euro accessory slots for dielectric earmuffs and arc/splash visors.",
    standards: [
      { body: "EN", code: "397:2012+A1:2012", rating: "440 Vac, -30 °C" },
      { body: "ANSI/ISEA", code: "Z89.1-2014 (R2019)", rating: "Type I, Class E" },
    ],
    uom: "piece",
    moq: 500,
    orderIncrement: 20,
    sizes: ["52-63 cm"],
    colors: ["White", "Yellow", "Orange", "Blue"],
    leadTimeDays: 30,
    currency: "USD",
    priceVisibility: "public_list",
    priceTiers: [
      { minQty: 500, unitPriceCents: 640 },
      { minQty: 1000, unitPriceCents: 590 },
      { minQty: 5000, unitPriceCents: 530 },
    ],
    images: [
      {
        url: "/images/products/wx-hh-e-01-yellow-hard-hat-fitted-mannequin.jpg",
        alt: "VTGS WX-HH-E-01 yellow Class E non-vented HDPE hard hat fitted with 4-point chin strap on industrial mannequin",
        width: 1080,
        height: 810,
      },
      {
        url: "/images/products/wx-hh-e-01-yellow-white-class-e-hdpe-hard-hats.jpg",
        alt: "VTGS WX-HH-E-01 white and yellow non-vented dielectric HDPE safety helmets on exhibition display shelf",
        width: 1080,
        height: 810,
      },
      {
        url: "/images/products/wx-hh-e-01-red-industrial-safety-helmet-front.jpg",
        alt: "VTGS WX-HH-E-01 reinforced crown ridge industrial safety helmet front close-up on display mannequin",
        width: 1080,
        height: 810,
      },
    ],
    datasheetUrl: "/datasheets/WX-HH-E-01.pdf",
  },
] as const satisfies readonly PpeSku[];

export type SkuCode = (typeof CATALOGUE)[number]["sku"];

const BY_SKU: ReadonlyMap<string, PpeSku> = new Map(CATALOGUE.map((p): [string, PpeSku] => [p.sku, p]));

export function findSku(code: string): PpeSku | undefined {
  return BY_SKU.get(code);
}

/** Returns every rule a SKU breaks; empty when the record is consistent. */
export function checkSku(p: PpeSku): string[] {
  const issues: string[] = [];
  const isPositiveInt = (n: number) => Number.isInteger(n) && n > 0;
  if (!isPositiveInt(p.moq)) issues.push(`${p.sku}: moq must be a positive integer`);
  if (!isPositiveInt(p.orderIncrement)) issues.push(`${p.sku}: orderIncrement must be a positive integer`);
  if (isPositiveInt(p.moq) && isPositiveInt(p.orderIncrement) && p.moq % p.orderIncrement !== 0) {
    issues.push(`${p.sku}: moq must be a multiple of orderIncrement`);
  }
  if (p.priceTiers.length === 0) issues.push(`${p.sku}: needs at least one price tier`);
  if (p.priceTiers[0] && p.priceTiers[0].minQty !== p.moq) issues.push(`${p.sku}: first tier must start at moq`);
  p.priceTiers.forEach((t, i) => {
    if (!isPositiveInt(t.minQty) || !isPositiveInt(t.unitPriceCents)) {
      issues.push(`${p.sku}: tier ${i + 1} needs positive integer minQty and unitPriceCents`);
    }
    const prev = p.priceTiers[i - 1];
    if (prev && t.minQty <= prev.minQty) issues.push(`${p.sku}: tiers must be ascending by minQty`);
    if (prev && t.unitPriceCents > prev.unitPriceCents) issues.push(`${p.sku}: price must not rise with quantity`);
  });
  if (p.standards.length === 0) issues.push(`${p.sku}: needs at least one standard`);
  if (p.sizes.length === 0 || p.colors.length === 0) issues.push(`${p.sku}: needs sizes and colors`);
  if (p.images.length === 0) issues.push(`${p.sku}: needs at least one product image`);
  for (const img of p.images) {
    if (!img.url.startsWith(`/images/products/${p.sku.toLowerCase()}-`)) {
      issues.push(`${p.sku}: image ${img.url} must start with SKU slug /images/products/${p.sku.toLowerCase()}-`);
    }
    if (img.alt.trim().length < 15) {
      issues.push(`${p.sku}: image ${img.url} needs descriptive alt text`);
    }
  }
  return issues;
}
