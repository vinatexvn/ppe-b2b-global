/**
 * Public B2B PPE catalogue: types and sample SKUs.
 *
 * Prices are PUBLIC LIST PRICES in USD cents (integers, no floating point),
 * before freight, insurance, duties and taxes; buyers are quoted FOB, CIF or DDP
 * from Cat Lai, Ho Chi Minh City (VNCLI). They are sample values for
 * development and must be confirmed by Sales before go-live.
 * Never store internal cost, margin or supplier names in this file.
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
  /** Served from /public/datasheets. */
  readonly datasheetUrl: `/datasheets/${string}.pdf`;
}

const EU_SHOE_SIZES = ["38", "39", "40", "41", "42", "43", "44", "45", "46", "47"] as const;
const APPAREL_SIZES = ["S", "M", "L", "XL", "2XL", "3XL", "4XL"] as const;

export const CATALOGUE = [
  {
    sku: "WX-SB-S3-01",
    name: "WORKX S3 Composite-Toe Safety Boot",
    category: "safety_footwear",
    description:
      "Mid-cut full-grain leather boot, composite toe cap, non-metallic anti-penetration midsole, PU/rubber outsole, heat-resistant to 300 °C contact.",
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
    datasheetUrl: "/datasheets/WX-SB-S3-01.pdf",
  },
  {
    sku: "WX-GL-CR-A6",
    name: "WORKX Cut-Resistant Glove, Nitrile Foam Palm",
    category: "hand_protection",
    description:
      "13-gauge HPPE/glass-fibre knit liner with sandy nitrile foam palm coating for oily grip. Touchscreen-compatible fingertips.",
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
    datasheetUrl: "/datasheets/WX-GL-CR-A6.pdf",
  },
  {
    sku: "WX-CV-FR-01",
    name: "WORKX Flame-Resistant Coverall, 280 gsm",
    category: "protective_clothing",
    description:
      "Inherent-FR modacrylic/cotton twill coverall with two-way zip under storm flap, FR reflective tape, knee-pad pockets. Industrial wash up to 75 °C.",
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
    datasheetUrl: "/datasheets/WX-CV-FR-01.pdf",
  },
  {
    sku: "WX-HH-E-01",
    name: "WORKX Non-Vented Hard Hat, Class E",
    category: "head_protection",
    description:
      "HDPE shell with 6-point textile suspension and ratchet adjustment, 30 mm accessory slots for earmuffs. Electrical insulation rated.",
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
  return issues;
}
