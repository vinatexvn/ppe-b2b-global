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
  /** Served from /public/images/products as optimized WebP with SKU-matched SEO filename. */
  readonly url: `/images/products/${string}.webp`;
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
  /** Real product photographs in WebP format (primary image first, followed by alternate angles). */
  readonly images: readonly [ProductImage, ...ProductImage[]];
  /** Served from /public/datasheets. */
  readonly datasheetUrl: `/datasheets/${string}.pdf`;
}

export const CATALOGUE = [
  {
    "sku": "WX-SB-S3-01",
    "name": "VTGS S3S Composite-Toe Full-Grain Leather Safety Boot",
    "category": "safety_footwear",
    "description": "Mid-cut embossed water-repellent full-grain leather safety boot engineered for heavy manufacturing, petrochemical maintenance, and civil engineering. Features a 200 J metal-free composite toe cap, non-metallic anti-perforation midsole, moisture-wicking 3D air-mesh lining, and fuel-oil-resistant dual-density PU/nitrile rubber outsole rated for 300 °C HRO contact heat.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S3S SR FO"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 EH"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Black"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2450
      },
      {
        "minQty": 500,
        "unitPriceCents": 2280
      },
      {
        "minQty": 1000,
        "unitPriceCents": 2140
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1990
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-sb-s3-01-s3s-composite-toe-safety-boot.webp",
        "alt": "VTGS WX-SB-S3-01 (ZM212) black water-repellent embossed full-grain leather mid-cut ankle collar industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-SB-S3-01.pdf"
  },
  {
    "sku": "WX-GL-CR-A6",
    "name": "VTGS Cut-Level A6 Sandy-Nitrile 13G HPPE Work Glove",
    "category": "hand_protection",
    "description": "Seamless 13-gauge high-performance polyethylene (HPPE) and glass-fibre cut-resistant liner dipped with micro-sandy nitrile foam across the palm and fingers for secure grip on oiled stamped metal, automotive assemblies, and precision sheet glass. Equipped with reinforced thumb crotch, colour-coded knit wrist cuff, and capacitive touchscreen fingertips.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "21420:2020"
      },
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "4X43F"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Cut A6"
      }
    ],
    "uom": "pair",
    "moq": 1200,
    "orderIncrement": 12,
    "sizes": [
      "7",
      "8",
      "9",
      "10",
      "11"
    ],
    "colors": [
      "Grey/Black"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 1200,
        "unitPriceCents": 285
      },
      {
        "minQty": 3600,
        "unitPriceCents": 255
      },
      {
        "minQty": 12000,
        "unitPriceCents": 230
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-gl-cr-a6-hppe-sandy-nitrile-cut-a6-glove-front.webp",
        "alt": "VTGS WX-GL-CR-A6 13-gauge grey HPPE knit cut-resistant work gloves with black sandy nitrile palm coating",
        "width": 1200,
        "height": 900
      },
      {
        "url": "/images/products/wx-gl-cr-a6-hppe-sandy-nitrile-cut-a6-glove-rack.webp",
        "alt": "VTGS WX-GL-CR-A6 EN 388 4X43F and ANSI Cut A6 sandy-nitrile industrial gloves on trade display rack",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-CR-A6.pdf"
  },
  {
    "sku": "WX-CV-FR-01",
    "name": "VTGS 280 gsm Inherent Flame-Resistant Coverall",
    "category": "protective_clothing",
    "description": "Heavy-duty 280 gsm inherent flame-resistant twill coverall cut on automated CNC V9E equipment at our Ho Chi Minh City garment plant. Constructed with aramid sewing thread, concealed two-way brass zipper beneath a protective storm flap, 50 mm FR retroreflective bands across shoulders, sleeves and legs, action-back elastication, knee-pad pockets, and 75 °C industrial laundry durability.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN ISO",
        "code": "11612:2015",
        "rating": "A1 B1 C1 E1 F1"
      },
      {
        "body": "EN ISO",
        "code": "11611:2015",
        "rating": "Class 1 A1"
      },
      {
        "body": "NFPA",
        "code": "2112:2018"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 1,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Navy",
      "Royal Blue"
    ],
    "leadTimeDays": 50,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 3800
      },
      {
        "minQty": 600,
        "unitPriceCents": 3550
      },
      {
        "minQty": 1200,
        "unitPriceCents": 3320
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-cv-fr-01-w-f08-280-gsm-inherent-flame-resistant-coverall.webp",
        "alt": "VTGS WX-CV-FR-01 (W-F08) navy 280 gsm inherent flame-resistant coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-CV-FR-01.pdf"
  },
  {
    "sku": "WX-HH-E-01",
    "name": "VTGS Class E Dielectric Non-Vented HDPE Hard Hat",
    "category": "head_protection",
    "description": "Injection-moulded high-density polyethylene (HDPE) non-vented electrical safety helmet with reinforced crown impact ribs, 6-point woven textile shock-absorbing suspension, glove-friendly wheel-ratchet headband (52–63 cm), replaceable sweatband, and universal 30 mm Euro accessory slots for dielectric earmuffs and arc/splash visors.",
    "standards": [
      {
        "body": "EN",
        "code": "397:2012+A1:2012",
        "rating": "440 Vac, -30 °C"
      },
      {
        "body": "ANSI/ISEA",
        "code": "Z89.1-2014 (R2019)",
        "rating": "Type I, Class E"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 20,
    "sizes": [
      "52-63 cm"
    ],
    "colors": [
      "White",
      "Yellow",
      "Orange",
      "Blue"
    ],
    "leadTimeDays": 30,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 640
      },
      {
        "minQty": 1000,
        "unitPriceCents": 590
      },
      {
        "minQty": 5000,
        "unitPriceCents": 530
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-hh-e-01-yellow-class-e-hdpe-hard-hat-fitted.webp",
        "alt": "VTGS WX-HH-E-01 yellow Class E non-vented HDPE hard hat fitted with 4-point chin strap on industrial mannequin",
        "width": 1200,
        "height": 900
      },
      {
        "url": "/images/products/wx-hh-e-01-white-yellow-class-e-hdpe-hard-hats.webp",
        "alt": "VTGS WX-HH-E-01 white and yellow non-vented dielectric HDPE safety hard hats on exhibition display shelf",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-HH-E-01.pdf"
  },
  {
    "sku": "WX-FR-HV-01",
    "name": "VTGS Two-Piece Offshore Hi-Vis Orange FR Checkered-Trim Suit",
    "category": "protective_clothing",
    "description": "Heavy-duty 2-piece fluorescent offshore orange flame-resistant and antistatic jacket-and-trouser set (TH-Y-FR1 270 gsm C98/ESD2 twill). Features stand-up throat-protection storm collar, concealed snap storm placket, 50 mm FR silver reflective chest/sleeve/leg bands, and distinctive blue-silver checkered retroreflective lower-hem trim.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "11612:2015",
        "rating": "A1 B1 C1"
      },
      {
        "body": "EN",
        "code": "1149-5:2018"
      },
      {
        "body": "NFPA",
        "code": "2112:2018"
      },
      {
        "body": "ASTM",
        "code": "F1506-20a",
        "rating": "CAT 2"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Offshore Orange"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 4150
      },
      {
        "minQty": 600,
        "unitPriceCents": 3880
      },
      {
        "minQty": 1200,
        "unitPriceCents": 3620
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fr-hv-01-offshore-hi-vis-orange-fr-jacket-front.webp",
        "alt": "VTGS WX-FR-HV-01 fluorescent offshore orange flame-resistant jacket with stand storm collar and 50 mm FR reflective bands",
        "width": 1200,
        "height": 900
      },
      {
        "url": "/images/products/wx-fr-hv-01-offshore-hi-vis-orange-fr-two-piece-suit.webp",
        "alt": "VTGS WX-FR-HV-01 full two-piece offshore orange flame-resistant suit showing checkered reflective jacket hem and twin-band trousers",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-FR-HV-01.pdf"
  },
  {
    "sku": "WX-WS-JP-01",
    "name": "VTGS Japanese-Spec FDI Antistatic Engineer Blouson & Trouser Set",
    "category": "protective_clothing",
    "description": "Precision Japanese JIS-inspired 2-piece factory engineer uniform tailored from 240 gsm T65/C34/ESD1 conductive antistatic twill (TH-Y-321). Features zip-front blouson with dual vertical-zip & flap chest pockets, left-arm pen divider, action pleats, and clean flat-front work trousers, 100% conveyor needle-detected.",
    "standards": [
      {
        "body": "EN",
        "code": "1149-5:2018",
        "rating": "Antistatic Twill"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Silver Mist Grey",
      "Slate Blue"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2180
      },
      {
        "minQty": 600,
        "unitPriceCents": 2020
      },
      {
        "minQty": 1500,
        "unitPriceCents": 1860
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ws-jp-01-japanese-spec-fdi-antistatic-blouson-detail.webp",
        "alt": "VTGS WX-WS-JP-01 silver-grey Japanese-spec FDI antistatic engineer blouson chest pocket and collar detail",
        "width": 1200,
        "height": 900
      },
      {
        "url": "/images/products/wx-ws-jp-01-japanese-spec-fdi-antistatic-work-suit-full.webp",
        "alt": "VTGS WX-WS-JP-01 full two-piece Japanese-spec FDI technical blouson and trouser set on booth mannequin",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-WS-JP-01.pdf"
  },
  {
    "sku": "WX-ESD-CS-01",
    "name": "VTGS Carbon-Grid ESD Cleanroom Hooded Coverall & Bootie System",
    "category": "protective_clothing",
    "description": "Reusable woven polyester/conductive-carbon filament ESD cleanroom ensemble (TH-Y-D35 / TH-Y-330 5 mm conductive stripe/grid) comprising full-coverage hooded jacket/coverall with face-mask snap integration and matching anti-static high-shaft cleanroom booties for semiconductor wafer, SMT electronics, and pharmaceutical aseptic lines.",
    "standards": [
      {
        "body": "EN",
        "code": "1149-5:2018",
        "rating": "Electrostatic Dissipative"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colors": [
      "Cleanroom Sky Blue",
      "White"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1850
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1690
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1540
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-esd-cs-01-carbon-grid-esd-cleanroom-hooded-suit-front.webp",
        "alt": "VTGS WX-ESD-CS-01 sky-blue conductive carbon-grid ESD cleanroom hooded suit and bootie system front view",
        "width": 1200,
        "height": 900
      },
      {
        "url": "/images/products/wx-esd-cs-01-carbon-grid-esd-cleanroom-hooded-suit-angle.webp",
        "alt": "VTGS WX-ESD-CS-01 anti-static cleanroom hooded garment and cleanroom overboots three-quarter mannequin view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-ESD-CS-01.pdf"
  },
  {
    "sku": "WX-FW-ZM732",
    "name": "VTGS ZM732 10kV Dielectric Sand Nubuck & Oxford Heavy-Duty Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM732) built with premium sand nubuck leather reinforced with high-tenacity Oxford panels and rubber toe bumper, breathable 3D air-mesh, 200 J impact toe protection, puncture-resistant midsole, and 10 kV dielectric EVA/nitrile rubber lugged outsole tested for 10 kV electrical insulation.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "SB P SR FO"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 EH (10 kV)"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46"
    ],
    "colors": [
      "Sand Nubuck/Black"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2420
      },
      {
        "minQty": 500,
        "unitPriceCents": 2250
      },
      {
        "minQty": 1000,
        "unitPriceCents": 2100
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1960
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm732-zm732-10kv-sand-nubuck-dielectric-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM732 (ZM732) sand nubuck/black premium sand nubuck leather reinforced with high-tenacity Oxford panels and rubber toe bumper industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM732.pdf"
  },
  {
    "sku": "WX-AP-P03",
    "name": "VTGS WX-P03 300D PU Seam-Sealed Hi-Vis Yellow Insulated Bomber Jacket",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-P03) from 300D PU-coated waterproof fluorescent Oxford with quilted thermal wadding. Engineered with hot-air seam-sealed outer shell, fleece-lined stand collar, concealable storm hood, 50 mm shoulder/chest/arm reflective tape, and soil-hiding black rib cuffs and hem, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 3"
      },
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1"
      },
      {
        "body": "EN",
        "code": "342:2017"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 3"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Yellow/Black"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2790
      },
      {
        "minQty": 600,
        "unitPriceCents": 2580
      },
      {
        "minQty": 1200,
        "unitPriceCents": 2380
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-p03-wx-p03-300d-pu-seam-sealed-hi-vis-yellow-insulated-bombe.webp",
        "alt": "VTGS WX-AP-P03 (WX-P03) hi-vis yellow/black 300d pu seam-sealed hi-vis yellow insulated bomber jacket studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-P03.pdf"
  },
  {
    "sku": "WX-TH-T761",
    "name": "VTGS TH-R-T761 248 gsm Mechanical-Stretch Spandex Coverall",
    "category": "protective_clothing",
    "description": "Ergonomic stretch industrial boiler suit cut on CNC V9E tables from TH-R-T761 248 gsm T80/C18/SP2 (70D elastane weft stretch) twill. Combines dynamic knee-and-shoulder stretch recovery for automotive maintenance and M&E technicians with 50 mm retroreflective sleeve and leg bands.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN",
        "code": "17353:2020",
        "rating": "Type B2"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Dark Navy",
      "Sulphur Yellow",
      "Terracotta Orange",
      "Rust Orange"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2240
      },
      {
        "minQty": 600,
        "unitPriceCents": 2080
      },
      {
        "minQty": 1500,
        "unitPriceCents": 1920
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-th-t761-th-r-t761-248gsm-stretch-spandex-coverall.webp",
        "alt": "VTGS WX-TH-T761 248 gsm T80/C18/SP2 elastane-stretch industrial coveralls in navy, yellow, and orange colourways",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-TH-T761.pdf"
  },
  {
    "sku": "WX-HH-FR-03",
    "name": "VTGS Reinforced-Crown Thermal & Rescue Safety Helmet",
    "category": "head_protection",
    "description": "High-heat thermoplastic/ABS industrial rescue, petrochemical turnaround, and plant fire-brigade safety helmet featuring raised crown impact spine, integrated front headlamp/badge bracket, lateral goggle/visor clips, 6-point suspension, and flame-resistant chin strap.",
    "standards": [
      {
        "body": "EN",
        "code": "397:2012+A1:2012",
        "rating": "440 Vac, MM, +150 °C"
      },
      {
        "body": "ANSI/ISEA",
        "code": "Z89.1-2014 (R2019)",
        "rating": "Type I, Class E"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 20,
    "sizes": [
      "53-63 cm"
    ],
    "colors": [
      "Signal Red",
      "Hi-Vis Orange"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1180
      },
      {
        "minQty": 900,
        "unitPriceCents": 1080
      },
      {
        "minQty": 3000,
        "unitPriceCents": 970
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-hh-fr-03-red-thermal-rescue-safety-helmet-front.webp",
        "alt": "VTGS WX-HH-FR-03 red reinforced-crown industrial thermal and rescue safety helmet with front headlamp bracket",
        "width": 1200,
        "height": 900
      },
      {
        "url": "/images/products/wx-hh-fr-03-red-thermal-rescue-safety-helmet-profile.webp",
        "alt": "VTGS WX-HH-FR-03 red industrial rescue safety helmet lateral profile showing side retention clips and neck clearance",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-HH-FR-03.pdf"
  },
  {
    "sku": "WX-GL-WL-04",
    "name": "VTGS Split-Cowhide Leather Welding & Rigging Gauntlet Glove",
    "category": "hand_protection",
    "description": "350 mm heavy select split-cowhide leather MIG/stick welding and steel-rigging gauntlet sewn with para-aramid heat-resistant thread, full cotton fleece thermal palm liner, and reinforced wing thumb for shipyard and structural steel fabrication.",
    "standards": [
      {
        "body": "EN",
        "code": "12477:2001+A1:2005",
        "rating": "Type A"
      },
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "4244X"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Conductive Heat 4"
      }
    ],
    "uom": "pair",
    "moq": 600,
    "orderIncrement": 12,
    "sizes": [
      "10",
      "11"
    ],
    "colors": [
      "Amber Gold/Natural"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 600,
        "unitPriceCents": 460
      },
      {
        "minQty": 1800,
        "unitPriceCents": 415
      },
      {
        "minQty": 6000,
        "unitPriceCents": 375
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-gl-wl-04-split-cowhide-leather-welding-gauntlet-glove.webp",
        "alt": "VTGS WX-GL-WL-04 amber split-cowhide leather extended-cuff welding and heavy rigging gauntlet glove",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-WL-04.pdf"
  },
  {
    "sku": "WX-FW-ZM005",
    "name": "VTGS ZM005 Embossed Grain Leather Oil-Resistant Low-Cut Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM005) built with embossed textured full-grain cowhide leather, breathable grey 3D air-mesh, 200 J impact toe protection, puncture-resistant midsole, and fuel-oil-resistant dual-density rubber/PU outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Black"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2150
      },
      {
        "minQty": 500,
        "unitPriceCents": 1990
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1860
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1740
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm005-zm005-embossed-leather-low-cut-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM005 (ZM005) black embossed textured full-grain cowhide leather industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM005.pdf"
  },
  {
    "sku": "WX-FW-ZM022",
    "name": "VTGS ZM022 Carbon-Stripe Embossed Leather 200J Steel-Toe Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM022) built with embossed grain leather with lateral carbon-weave accent, moisture-wicking grey air-mesh, 200 J impact toe protection, puncture-resistant midsole, and direct-injection dual-density PU/PU slip-resistant outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Black/Silver"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2120
      },
      {
        "minQty": 500,
        "unitPriceCents": 1960
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1840
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1720
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm022-zm022-carbon-stripe-steel-toe-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM022 (ZM022) black/silver embossed grain leather with lateral carbon-weave accent industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM022.pdf"
  },
  {
    "sku": "WX-FW-ZM080",
    "name": "VTGS ZM080 Breathable Suede & Technical Mesh ESD Safety Sneaker",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM080) built with abrasion-resistant split suede leather with ventilated technical mesh panels, breathable grey mesh, 200 J impact toe protection, puncture-resistant midsole, and direct-injection dual-density PU/PU ESD outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Grey/Navy"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2080
      },
      {
        "minQty": 500,
        "unitPriceCents": 1930
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1800
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1680
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm080-zm080-suede-mesh-esd-safety-sneaker.webp",
        "alt": "VTGS WX-FW-ZM080 (ZM080) grey/navy abrasion-resistant split suede leather with ventilated technical mesh panels industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM080.pdf"
  },
  {
    "sku": "WX-FW-ZM082",
    "name": "VTGS ZM082 Abrasion-Resistant Grey Suede Industrial Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM082) built with heavy-duty industrial split suede leather with reinforced heel counter, breathable grey mesh, 200 J impact toe protection, puncture-resistant midsole, and direct-injection dual-density PU/PU shock-absorbing outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Slate Grey/Black"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2090
      },
      {
        "minQty": 500,
        "unitPriceCents": 1940
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1810
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1690
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm082-zm082-grey-suede-industrial-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM082 (ZM082) slate grey/black heavy-duty industrial split suede leather with reinforced heel counter industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM082.pdf"
  },
  {
    "sku": "WX-FW-ZM211",
    "name": "VTGS ZM211 Ventilated Hook-and-Loop Deep-Lug Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM211) built with embossed split leather with side airflow vents and quick-release hook-and-loop strap, moisture-wicking mesh, 200 J impact toe protection, puncture-resistant midsole, and deep-cleated tank-tread slip-resistant PU outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Black/Amber"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2140
      },
      {
        "minQty": 500,
        "unitPriceCents": 1980
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1850
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1730
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm211-zm211-ventilated-hook-loop-lug-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM211 (ZM211) black/amber embossed split leather with side airflow vents and quick-release hook-and-loop strap industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM211.pdf"
  },
  {
    "sku": "WX-FW-ZM235",
    "name": "VTGS ZM235 Sand Split-Leather Desma Rubber/PU Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM235) built with sand-tan embossed split cowhide leather with contrast yellow collar, breathable technical mesh, 200 J impact toe protection, puncture-resistant midsole, and Desma direct-moulded PU/tendon-rubber outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46"
    ],
    "colors": [
      "Sand/Yellow"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2280
      },
      {
        "minQty": 500,
        "unitPriceCents": 2120
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1980
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1850
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm235-zm235-sand-leather-desma-outsole-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM235 (ZM235) sand/yellow sand-tan embossed split cowhide leather with contrast yellow collar industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM235.pdf"
  },
  {
    "sku": "WX-FW-ZM672",
    "name": "VTGS ZM672 Sport-Trimmed Embossed Leather ESD Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM672) built with embossed leather with blue sport-collar trim and scuff-resistant toe, breathable mesh lining, 200 J impact toe protection, puncture-resistant midsole, and direct-injection dual-density PU/PU ESD outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Black/Blue"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2150
      },
      {
        "minQty": 500,
        "unitPriceCents": 1990
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1860
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1740
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm672-zm672-sport-trimmed-leather-esd-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM672 (ZM672) black/blue embossed leather with blue sport-collar trim and scuff-resistant toe industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM672.pdf"
  },
  {
    "sku": "WX-FW-ZM707",
    "name": "VTGS ZM707 Laceless Slip-On Breathable Mesh ESD Clean-Assembly Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM707) built with lightweight laceless slip-on technical mesh for electronics and clean assembly, grey breathable mesh, 200 J impact toe protection, puncture-resistant midsole, and ultralight single/dual-density cushioned PU ESD outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Black"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 1980
      },
      {
        "minQty": 500,
        "unitPriceCents": 1840
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1720
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1600
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm707-zm707-slip-on-mesh-esd-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM707 (ZM707) black lightweight laceless slip-on technical mesh for electronics and clean assembly industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM707.pdf"
  },
  {
    "sku": "WX-FW-ZM712",
    "name": "VTGS ZM712 Suede & High-Tenacity Oxford Desma Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM712) built with split suede leather combined with tear-resistant Oxford textile quarters, breathable air-mesh, 200 J impact toe protection, puncture-resistant midsole, and Desma PU/tendon-rubber high-abrasion outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "colors": [
      "Taupe Brown"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2240
      },
      {
        "minQty": 500,
        "unitPriceCents": 2080
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1950
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1820
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm712-zm712-suede-oxford-desma-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM712 (ZM712) taupe brown split suede leather combined with tear-resistant Oxford textile quarters industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM712.pdf"
  },
  {
    "sku": "WX-FW-ZM761",
    "name": "VTGS ZM761 6kV Dielectric Flyknit Ultralight EVA/Rubber Safety Sneaker",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM761) built with seamless high-airflow 3D Flyknit upper engineered for hot-climate M&E facilities, ventilated air-mesh, 200 J impact toe protection, puncture-resistant midsole, and 6 kV electrically insulating cushioned EVA/rubber outsole tested for 6 kV electrical insulation.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "SB P SR FO"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 EH (6 kV)"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46"
    ],
    "colors": [
      "Light Grey/White"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2290
      },
      {
        "minQty": 500,
        "unitPriceCents": 2130
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1990
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1860
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm761-zm761-6kv-dielectric-flyknit-safety-sneaker.webp",
        "alt": "VTGS WX-FW-ZM761 (ZM761) light grey/white seamless high-airflow 3D Flyknit upper engineered for hot-climate M&E facilities industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM761.pdf"
  },
  {
    "sku": "WX-FW-ZM786",
    "name": "VTGS ZM786 10kV Electrical-Hazard Red-Stitch Grain Leather Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM786) built with black embossed grain leather with high-contrast red aramid-style stitching, breathable crimson air-mesh, 200 J impact toe protection, puncture-resistant midsole, and 10 kV electrically insulating dual-density PU/PU outsole tested for 10 kV electrical insulation.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "SB P SR FO"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 EH (10 kV)"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46"
    ],
    "colors": [
      "Black/Red"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2360
      },
      {
        "minQty": 500,
        "unitPriceCents": 2190
      },
      {
        "minQty": 1000,
        "unitPriceCents": 2050
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1910
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm786-zm786-10kv-dielectric-grain-leather-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM786 (ZM786) black/red black embossed grain leather with high-contrast red aramid-style stitching industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM786.pdf"
  },
  {
    "sku": "WX-FW-ZM791",
    "name": "VTGS ZM791 10kV Dielectric Suede & Ventilated Mesh Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM791) built with black split suede leather with breathable mesh quarters for substation technicians, moisture-wicking mesh, 200 J impact toe protection, puncture-resistant midsole, and 10 kV dielectric slip-resistant dual-density PU/PU outsole tested for 10 kV electrical insulation.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "SB P SR FO"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 EH (10 kV)"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46"
    ],
    "colors": [
      "Black/Red Mesh"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2340
      },
      {
        "minQty": 500,
        "unitPriceCents": 2180
      },
      {
        "minQty": 1000,
        "unitPriceCents": 2040
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1900
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm791-zm791-10kv-suede-mesh-dielectric-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM791 (ZM791) black/red mesh black split suede leather with breathable mesh quarters for substation technicians industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM791.pdf"
  },
  {
    "sku": "WX-FW-ZM815",
    "name": "VTGS ZM815 Sport Microfiber & Mesh ESD Industrial Safety Sneaker",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM815) built with high-flex synthetic microfiber paired with breathable mesh for semiconductor & FDI lines, amber breathable air-mesh, 200 J impact toe protection, puncture-resistant midsole, and lightweight dual-density PU/PU ESD outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Black/Amber"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2190
      },
      {
        "minQty": 500,
        "unitPriceCents": 2040
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1900
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1780
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm815-zm815-sport-microfiber-esd-safety-sneaker.webp",
        "alt": "VTGS WX-FW-ZM815 (ZM815) black/amber high-flex synthetic microfiber paired with breathable mesh for semiconductor & FDI lines industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM815.pdf"
  },
  {
    "sku": "WX-FW-ZM226",
    "name": "VTGS ZM226 Olive Suede Mid-Cut Ankle-Support Safety Boot",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM226) built with olive-green split suede mid-cut upper with moulded TPU toe bumper, breathable technical mesh, 200 J impact toe protection, puncture-resistant midsole, and direct-injection dual-density PU/PU rugged outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Olive Green/Black"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2320
      },
      {
        "minQty": 500,
        "unitPriceCents": 2160
      },
      {
        "minQty": 1000,
        "unitPriceCents": 2020
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1890
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm226-zm226-olive-suede-mid-cut-safety-boot.webp",
        "alt": "VTGS WX-FW-ZM226 (ZM226) olive green/black olive-green split suede mid-cut upper with moulded TPU toe bumper industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM226.pdf"
  },
  {
    "sku": "WX-FW-ZM227Y",
    "name": "VTGS ZM227Y Scuff-Capped Microfiber EVA/Rubber Athletic Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM227Y) built with tear-resistant grey/red microfiber with reinforced anti-scuff toe cap, breathable mesh, 200 J impact toe protection, puncture-resistant midsole, and high-rebound EVA midsole with abrasion-resistant rubber tread with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Charcoal/Red"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2260
      },
      {
        "minQty": 500,
        "unitPriceCents": 2100
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1960
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1830
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm227y-zm227y-scuff-cap-microfiber-athletic-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM227Y (ZM227Y) charcoal/red tear-resistant grey/red microfiber with reinforced anti-scuff toe cap industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM227Y.pdf"
  },
  {
    "sku": "WX-FW-ZM228",
    "name": "VTGS ZM228 Olive Suede Scuff-Bumper Low-Cut Industrial Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM228) built with olive split suede leather with over-cap rubberized toe bumper, breathable mesh, 200 J impact toe protection, puncture-resistant midsole, and direct-injection dual-density PU/PU slip-resistant outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Olive Green/Black"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2210
      },
      {
        "minQty": 500,
        "unitPriceCents": 2050
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1920
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1790
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm228-zm228-olive-suede-scuff-bumper-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM228 (ZM228) olive green/black olive split suede leather with over-cap rubberized toe bumper industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM228.pdf"
  },
  {
    "sku": "WX-FW-ZM300",
    "name": "VTGS ZM300 Charcoal Suede & Oxford Dual-Density PU Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM300) built with charcoal split suede combined with breathable Oxford side inserts, grey breathable mesh, 200 J impact toe protection, puncture-resistant midsole, and direct-injection dual-density PU/PU oil-resistant outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Charcoal Grey"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2160
      },
      {
        "minQty": 500,
        "unitPriceCents": 2010
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1880
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1750
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm300-zm300-charcoal-suede-oxford-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM300 (ZM300) charcoal grey charcoal split suede combined with breathable Oxford side inserts industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM300.pdf"
  },
  {
    "sku": "WX-FW-ZM312",
    "name": "VTGS ZM312 Nubuck Orange-Contrast High-Rebound Foam Rubber Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM312) built with black split cowhide nubuck with high-visibility orange collar and outsole accents, breathable mesh, 200 J impact toe protection, puncture-resistant midsole, and shock-absorbing foamed rubber high-traction outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46"
    ],
    "colors": [
      "Black/Orange"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2280
      },
      {
        "minQty": 500,
        "unitPriceCents": 2120
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1980
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1850
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm312-zm312-nubuck-orange-rebound-rubber-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM312 (ZM312) black/orange black split cowhide nubuck with high-visibility orange collar and outsole accents industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM312.pdf"
  },
  {
    "sku": "WX-FW-ZM326",
    "name": "VTGS ZM326 Green-Stitch Split Nubuck Desma Tendon-Outsole Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM326) built with split cowhide nubuck leather with green contrast reinforcement stitching, breathable green air-mesh, 200 J impact toe protection, puncture-resistant midsole, and Desma direct-injected PU/tendon-rubber outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46"
    ],
    "colors": [
      "Black/Green"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2290
      },
      {
        "minQty": 500,
        "unitPriceCents": 2130
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1990
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1860
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm326-zm326-nubuck-green-stitch-desma-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM326 (ZM326) black/green split cowhide nubuck leather with green contrast reinforcement stitching industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM326.pdf"
  },
  {
    "sku": "WX-FW-ZM337",
    "name": "VTGS ZM337 Sport Nubuck & Oxford Crimson-Sole ESD Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM337) built with athletic nubuck leather and Oxford textile upper with lateral support webbing, breathable mesh, 200 J impact toe protection, puncture-resistant midsole, and dual-density PU/PU ESD outsole with crimson tread with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Black/Crimson"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2220
      },
      {
        "minQty": 500,
        "unitPriceCents": 2060
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1930
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1800
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm337-zm337-sport-nubuck-oxford-esd-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM337 (ZM337) black/crimson athletic nubuck leather and Oxford textile upper with lateral support webbing industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM337.pdf"
  },
  {
    "sku": "WX-FW-ZM709",
    "name": "VTGS ZM709 Dual Hook-and-Loop Strap Scuff-Toe Logistics Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM709) built with abrasion-guarded toe leather with dual hook-and-loop fast-entry straps, breathable air-mesh, 200 J impact toe protection, puncture-resistant midsole, and direct-injection dual-density PU/PU slip-resistant outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Charcoal/Black"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2180
      },
      {
        "minQty": 500,
        "unitPriceCents": 2030
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1890
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1760
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm709-zm709-dual-strap-velcro-logistics-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM709 (ZM709) charcoal/black abrasion-guarded toe leather with dual hook-and-loop fast-entry straps industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM709.pdf"
  },
  {
    "sku": "WX-FW-ZM722",
    "name": "VTGS ZM722 Heavy-Duty Charcoal Cowhide Nubuck Industrial Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM722) built with thick split cowhide nubuck leather engineered for heavy mechanical workshops, breathable mesh, 200 J impact toe protection, puncture-resistant midsole, and dual-density PU/PU fuel-oil-resistant outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Charcoal/Grey"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2250
      },
      {
        "minQty": 500,
        "unitPriceCents": 2090
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1950
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1820
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm722-zm722-heavy-duty-charcoal-nubuck-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM722 (ZM722) charcoal/grey thick split cowhide nubuck leather engineered for heavy mechanical workshops industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM722.pdf"
  },
  {
    "sku": "WX-FW-ZM749",
    "name": "VTGS ZM749 Wheat Nubuck & Oxford Mid-Cut Construction Safety Boot",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM749) built with wheat-tan nubuck leather with padded Oxford ankle collar and rubber toe cap, breathable mesh, 200 J impact toe protection, puncture-resistant midsole, and lightweight EVA midsole with lugged nitrile rubber outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Wheat Tan/Black"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2480
      },
      {
        "minQty": 500,
        "unitPriceCents": 2310
      },
      {
        "minQty": 1000,
        "unitPriceCents": 2160
      },
      {
        "minQty": 3000,
        "unitPriceCents": 2010
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm749-zm749-wheat-nubuck-mid-cut-construction-boot.webp",
        "alt": "VTGS WX-FW-ZM749 (ZM749) wheat tan/black wheat-tan nubuck leather with padded Oxford ankle collar and rubber toe cap industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM749.pdf"
  },
  {
    "sku": "WX-FW-ZM806",
    "name": "VTGS ZM806 Diamond-Embossed Leather & Microfiber EVA/Rubber Safety Sneaker",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM806) built with diamond-textured leather and microfiber athletic upper with white contrast wave, breathable mesh, 200 J impact toe protection, puncture-resistant midsole, and cushioned EVA/rubber high-mileage logistics outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46"
    ],
    "colors": [
      "Black/White"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2290
      },
      {
        "minQty": 500,
        "unitPriceCents": 2130
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1990
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1860
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm806-zm806-diamond-leather-microfiber-safety-sneaker.webp",
        "alt": "VTGS WX-FW-ZM806 (ZM806) black/white diamond-textured leather and microfiber athletic upper with white contrast wave industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM806.pdf"
  },
  {
    "sku": "WX-FW-ZMXF2002",
    "name": "VTGS ZMXF2002 High-Cut Full-Grain Leather & Oxford Rigging Safety Boot",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZMXF2002) built with 8-inch high-cut full-grain cowhide leather with ballistic Oxford shaft and speed hooks, breathable padded mesh, 200 J impact toe protection, puncture-resistant midsole, and solid heat- and oil-resistant nitrile rubber lugged outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44"
    ],
    "colors": [
      "Black/Orange Lace"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2890
      },
      {
        "minQty": 500,
        "unitPriceCents": 2690
      },
      {
        "minQty": 1000,
        "unitPriceCents": 2520
      },
      {
        "minQty": 3000,
        "unitPriceCents": 2350
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zmxf2002-zmxf2002-high-cut-full-grain-rigging-boot.webp",
        "alt": "VTGS WX-FW-ZMXF2002 (ZMXF2002) black/orange lace 8-inch high-cut full-grain cowhide leather with ballistic Oxford shaft and speed hooks industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZMXF2002.pdf"
  },
  {
    "sku": "WX-FW-ZM373",
    "name": "VTGS ZM373 6-Inch Black Cowhide Nubuck Solid-Rubber Rigger Boot",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM373) built with 6-inch ankle-stabilizing black cowhide nubuck leather with white contrast stitching, breathable mesh, 200 J impact toe protection, puncture-resistant midsole, and solid slip- and heat-resistant industrial rubber outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44"
    ],
    "colors": [
      "Black"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2650
      },
      {
        "minQty": 500,
        "unitPriceCents": 2460
      },
      {
        "minQty": 1000,
        "unitPriceCents": 2300
      },
      {
        "minQty": 3000,
        "unitPriceCents": 2150
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm373-zm373-six-inch-black-nubuck-rigger-boot.webp",
        "alt": "VTGS WX-FW-ZM373 (ZM373) black 6-inch ankle-stabilizing black cowhide nubuck leather with white contrast stitching industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM373.pdf"
  },
  {
    "sku": "WX-FW-ZM377",
    "name": "VTGS ZM377 Ultralight Smooth Microfiber Canberra-Lined ESD Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM377) built with smooth wipe-clean black microfiber engineered for clean manufacturing & female/compact lasts, high-density Canberra moisture-wicking lining, 200 J impact toe protection, puncture-resistant midsole, and ultralight EVA/rubber slip-resistant ESD outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "34",
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42"
    ],
    "colors": [
      "Black"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2240
      },
      {
        "minQty": 500,
        "unitPriceCents": 2080
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1950
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1820
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm377-zm377-ultralight-microfiber-esd-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM377 (ZM377) black smooth wipe-clean black microfiber engineered for clean manufacturing & female/compact lasts industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM377.pdf"
  },
  {
    "sku": "WX-FW-ZM792",
    "name": "VTGS ZM792 Mid-Cut Embossed Leather Red-Trim Heavy Foundry Boot",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM792) built with mid-cut embossed full-grain leather with padded collar and red reinforcement stitching, high-grade BK breathable mesh, 200 J impact toe protection, puncture-resistant midsole, and oil- and slip-resistant cushioned PU outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Black/Red"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2390
      },
      {
        "minQty": 500,
        "unitPriceCents": 2220
      },
      {
        "minQty": 1000,
        "unitPriceCents": 2080
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1940
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm792-zm792-mid-cut-embossed-leather-foundry-boot.webp",
        "alt": "VTGS WX-FW-ZM792 (ZM792) black/red mid-cut embossed full-grain leather with padded collar and red reinforcement stitching industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM792.pdf"
  },
  {
    "sku": "WX-FW-ZM733",
    "name": "VTGS ZM733 Athletic Black Suede Ultralight EVA/Rubber ESD Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM733) built with lightweight sport split suede leather with white midsole contrast, high-grade BK mesh lining, 200 J impact toe protection, puncture-resistant midsole, and EVA/rubber shock-absorbing anti-slip outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "colors": [
      "Black/White"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2250
      },
      {
        "minQty": 500,
        "unitPriceCents": 2090
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1950
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1820
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm733-zm733-athletic-black-suede-eva-rubber-shoe.webp",
        "alt": "VTGS WX-FW-ZM733 (ZM733) black/white lightweight sport split suede leather with white midsole contrast industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM733.pdf"
  },
  {
    "sku": "WX-FW-ZM1880",
    "name": "VTGS ZM1880 Wide-Vent Nubuck & Breathable Mesh Tropical Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM1880) built with charcoal nubuck leather with oversized forefoot and quarter ventilation mesh windows, quick-dry air-mesh, 200 J impact toe protection, puncture-resistant midsole, and lightweight EVA/rubber outsole for tropical warehouses with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1PS SR FO ESD"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "colors": [
      "Charcoal/Yellow Accent"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2220
      },
      {
        "minQty": 500,
        "unitPriceCents": 2060
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1930
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1800
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm1880-zm1880-wide-vent-nubuck-mesh-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM1880 (ZM1880) charcoal/yellow accent charcoal nubuck leather with oversized forefoot and quarter ventilation mesh windows industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM1880.pdf"
  },
  {
    "sku": "WX-FW-ZM377EX",
    "name": "VTGS ZM377EX Executive Top-Grain Cowhide Ergonomic Plant-Manager Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM377EX) built with smooth top-grain cowhide leather tailored for chief engineers and HSE directors, premium breathable mesh lining, 200 J impact toe protection, puncture-resistant midsole, and Desma PU/tendon-rubber low-profile slip-resistant outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1P SR FO"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46"
    ],
    "colors": [
      "Executive Black"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2680
      },
      {
        "minQty": 500,
        "unitPriceCents": 2490
      },
      {
        "minQty": 1000,
        "unitPriceCents": 2330
      },
      {
        "minQty": 3000,
        "unitPriceCents": 2180
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm377ex-zm377ex-executive-top-grain-cowhide-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM377EX (ZM377EX) executive black smooth top-grain cowhide leather tailored for chief engineers and HSE directors industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM377EX.pdf"
  },
  {
    "sku": "WX-FW-ZM8022",
    "name": "VTGS ZM8022 Executive Perforated Top-Grain Cowhide Derby Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM8022) built with perforated breathable top-grain cowhide Derby dress upper with concealed 200 J toe cap, soft natural pigskin leather lining, 200 J impact toe protection, puncture-resistant midsole, and lightweight single-piece moulded PU dress-profile safety outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1P SR FO"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Dress Black"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2790
      },
      {
        "minQty": 500,
        "unitPriceCents": 2590
      },
      {
        "minQty": 1000,
        "unitPriceCents": 2420
      },
      {
        "minQty": 3000,
        "unitPriceCents": 2260
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm8022-zm8022-executive-perforated-cowhide-derby-shoe.webp",
        "alt": "VTGS WX-FW-ZM8022 (ZM8022) dress black perforated breathable top-grain cowhide Derby dress upper with concealed 200 J toe cap industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM8022.pdf"
  },
  {
    "sku": "WX-FW-ZM8023",
    "name": "VTGS ZM8023 Executive Slip-On Top-Grain Cowhide Loafer Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM8023) built with laceless top-grain cowhide executive loafer with elastic twin gore and concealed toe cap, natural breathable leather lining, 200 J impact toe protection, puncture-resistant midsole, and cushioned single-piece PU slip-resistant outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1P SR FO"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Dress Black"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2750
      },
      {
        "minQty": 500,
        "unitPriceCents": 2560
      },
      {
        "minQty": 1000,
        "unitPriceCents": 2390
      },
      {
        "minQty": 3000,
        "unitPriceCents": 2230
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm8023-zm8023-executive-slip-on-cowhide-loafer-shoe.webp",
        "alt": "VTGS WX-FW-ZM8023 (ZM8023) dress black laceless top-grain cowhide executive loafer with elastic twin gore and concealed toe cap industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM8023.pdf"
  },
  {
    "sku": "WX-FW-ZM8027",
    "name": "VTGS ZM8027 Executive Classic Lace-Up Top-Grain Cowhide Derby Safety Shoe",
    "category": "safety_footwear",
    "description": "Industrial B2B export safety footwear (Model ZM8027) built with classic plain-toe top-grain cowhide Derby upper transitioning seamlessly from boardroom to shop floor, natural soft leather lining, 200 J impact toe protection, puncture-resistant midsole, and oil- and slip-resistant solid nitrile rubber dress outsole with electrostatic dissipative (ESD) control.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20345:2022",
        "rating": "S1P SR FO"
      },
      {
        "body": "ASTM",
        "code": "F2413-18",
        "rating": "M/I/75 C/75 SD"
      }
    ],
    "uom": "pair",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "35",
      "36",
      "37",
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47"
    ],
    "colors": [
      "Gloss Black"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2850
      },
      {
        "minQty": 500,
        "unitPriceCents": 2650
      },
      {
        "minQty": 1000,
        "unitPriceCents": 2480
      },
      {
        "minQty": 3000,
        "unitPriceCents": 2310
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fw-zm8027-zm8027-executive-classic-cowhide-derby-shoe.webp",
        "alt": "VTGS WX-FW-ZM8027 (ZM8027) gloss black classic plain-toe top-grain cowhide Derby upper transitioning seamlessly from boardroom to shop floor industrial safety footwear studio profile",
        "width": 1152,
        "height": 864
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM8027.pdf"
  },
  {
    "sku": "WX-AP-WC01",
    "name": "VTGS W-C01 250 gsm Belted Action-Back Industrial Mechanics Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-C01) from 240–260 gsm 100% cotton or T/C 65/35 twill (TH-Y-265). Engineered with concealed front zipper placket, integrated waist belt with metal buckle, 2 chest pockets, 2 slant hip pockets, 2 rear patch pockets, and bar-tacked stress points, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Olive Grey"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1890
      },
      {
        "minQty": 600,
        "unitPriceCents": 1740
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1590
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wc01-w-c01-250-gsm-belted-action-back-industrial-mechanics-co.webp",
        "alt": "VTGS WX-AP-WC01 (W-C01) olive grey 250 gsm belted action-back industrial mechanics coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WC01.pdf"
  },
  {
    "sku": "WX-AP-WC02",
    "name": "VTGS W-C02 Multi-Pocket Cargo Thigh-Flap Industrial Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-C02) from 240–260 gsm cotton-rich or T/C 65/35 3/1 twill (TH-Y-265). Engineered with hidden front zipper, snap-adjustable cuffs, metal-buckle waist belt with rear elastic action waistband, 2 button-flap chest pockets, and 2 bellowed thigh cargo pockets, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Charcoal Navy"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1950
      },
      {
        "minQty": 600,
        "unitPriceCents": 1790
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1640
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wc02-w-c02-multi-pocket-cargo-thigh-flap-industrial-coverall.webp",
        "alt": "VTGS WX-AP-WC02 (W-C02) charcoal navy multi-pocket cargo thigh-flap industrial coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WC02.pdf"
  },
  {
    "sku": "WX-AP-WC15",
    "name": "VTGS W-C15 Horizontal Zip-Chest Maintenance & Shipyard Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-C15) from 245–265 gsm 100% cotton or CVC 60/40 twill (TH-Y-350). Engineered with dual horizontal zippered chest pockets preventing tool drop while bending, 2 thigh cargo pockets, elasticated back waist, and double-needle felled leg seams, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Royal Blue"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1980
      },
      {
        "minQty": 600,
        "unitPriceCents": 1820
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1670
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wc15-w-c15-horizontal-zip-chest-maintenance-shipyard-coverall.webp",
        "alt": "VTGS WX-AP-WC15 (W-C15) royal blue horizontal zip-chest maintenance & shipyard coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WC15.pdf"
  },
  {
    "sku": "WX-AP-WC05",
    "name": "VTGS W-C05 Heavy-Duty Khaki Engineering & Plant Maintenance Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-C05) from 240–260 gsm 100% cotton or T/C 65/35 industrial twill. Engineered with concealed front zip storm placket, dual flap chest pockets, elasticated rear waistband for unrestricted torso rotation, and heavy bar-tacking at crotch and pocket corners, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Earth Khaki"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1860
      },
      {
        "minQty": 600,
        "unitPriceCents": 1710
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1570
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wc05-w-c05-heavy-duty-khaki-engineering-plant-maintenance-cov.webp",
        "alt": "VTGS WX-AP-WC05 (W-C05) earth khaki heavy-duty khaki engineering & plant maintenance coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WC05.pdf"
  },
  {
    "sku": "WX-AP-WC03",
    "name": "VTGS W-C03 Metal-Zip Chest Pocket Shipbuilding & Rigging Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-C03) from 235–255 gsm 100% cotton or T/C 65/35 3/1 twill. Engineered with exposed brass/metal chest pocket zippers, left-sleeve pen slot, side-elasticated waist, and twin-needle chain-stitched side seams for high-pull durability, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Cobalt Blue"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1880
      },
      {
        "minQty": 600,
        "unitPriceCents": 1730
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1580
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wc03-w-c03-metal-zip-chest-pocket-shipbuilding-rigging-covera.webp",
        "alt": "VTGS WX-AP-WC03 (W-C03) cobalt blue metal-zip chest pocket shipbuilding & rigging coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WC03.pdf"
  },
  {
    "sku": "WX-AP-WC65",
    "name": "VTGS W-C65 Deep-Navy Oil-Concealing Marine & Engine-Room Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-C65) from 245 gsm soil-hiding dark navy cotton or T/C 65/35 twill (TH-Y-266). Engineered with concealed front zipper, 2 flap chest pockets, deep side pockets, elasticated rear waist, and reinforced double-stitched seat seam, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Dark Navy"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1880
      },
      {
        "minQty": 600,
        "unitPriceCents": 1730
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1580
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wc65-w-c65-deep-navy-oil-concealing-marine-engine-room-covera.webp",
        "alt": "VTGS WX-AP-WC65 (W-C65) dark navy deep-navy oil-concealing marine & engine-room coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WC65.pdf"
  },
  {
    "sku": "WX-AP-WC48",
    "name": "VTGS W-C48 Twin-Band 50mm Reflective Night-Shift Marine Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-C48) from 250 gsm cotton / poly-cotton twill with 50 mm retroreflective tape. Engineered with double 50 mm reflective bands across chest, shoulders, upper arms, and lower legs, button-tab cuffs, and elasticated back waist for port and tunnel maintenance, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN",
        "code": "17353:2020",
        "rating": "Type B3"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type O, Class 1"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Royal Blue Hi-Vis"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2150
      },
      {
        "minQty": 600,
        "unitPriceCents": 1980
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1820
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wc48-w-c48-twin-band-50mm-reflective-night-shift-marine-cover.webp",
        "alt": "VTGS WX-AP-WC48 (W-C48) royal blue hi-vis twin-band 50mm reflective night-shift marine coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WC48.pdf"
  },
  {
    "sku": "WX-AP-WC52",
    "name": "VTGS W-C52 Crimson Rigging Coverall with Shoulder & Limb Reflective Trim",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-C52) from 250 gsm cotton / T/C 65/35 twill in high-contrast signal red. Engineered with 50 mm shoulder reflective tape paired with 25 mm sleeve and leg bands, two-way main zipper, metal-zip chest pockets, and bar-tacked crotch gusset, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN",
        "code": "17353:2020",
        "rating": "Type B3"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type O, Class 1"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Signal Red"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2120
      },
      {
        "minQty": 600,
        "unitPriceCents": 1950
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1790
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wc52-w-c52-crimson-rigging-coverall-with-shoulder-limb-reflec.webp",
        "alt": "VTGS WX-AP-WC52 (W-C52) signal red crimson rigging coverall with shoulder & limb reflective trim studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WC52.pdf"
  },
  {
    "sku": "WX-AP-WC66",
    "name": "VTGS W-C66 Offshore Orange 50mm Reflective Oilfield & Utility Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-C66) from 250 gsm 100% cotton or T/C 65/35 offshore orange twill. Engineered with 50 mm high-gain retroreflective bands over shoulders, sleeves, and knees, concealed storm-flap zipper, and elasticated action waist, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN",
        "code": "17353:2020",
        "rating": "Type B3"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type O, Class 1"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Offshore Orange"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2140
      },
      {
        "minQty": 600,
        "unitPriceCents": 1970
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1810
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wc66-w-c66-offshore-orange-50mm-reflective-oilfield-utility-c.webp",
        "alt": "VTGS WX-AP-WC66 (W-C66) offshore orange offshore orange 50mm reflective oilfield & utility coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WC66.pdf"
  },
  {
    "sku": "WX-AP-WC23",
    "name": "VTGS W-C23 Belted Dual-Tone Yellow/Silver Reflective Mining Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-C23) from 250 gsm heavy poly-cotton / cotton twill. Engineered with twin 50 mm yellow-silver-yellow triple-trim reflective bands on shoulders, arms, and legs, detachable metal-buckle waist belt, and felled twin-needle seams, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN",
        "code": "17353:2020",
        "rating": "Type B3"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type O, Class 1"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Red/Yellow-Silver Trim"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2220
      },
      {
        "minQty": 600,
        "unitPriceCents": 2040
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1880
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wc23-w-c23-belted-dual-tone-yellow-silver-reflective-mining-c.webp",
        "alt": "VTGS WX-AP-WC23 (W-C23) red/yellow-silver trim belted dual-tone yellow/silver reflective mining coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WC23.pdf"
  },
  {
    "sku": "WX-AP-WC30",
    "name": "VTGS W-C30 Two-Tone Hi-Vis Orange & Navy Contrast Mining Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-C30) from 250 gsm poly-cotton two-tone contrast twill. Engineered with high-visibility orange upper torso paired with soil-resistant navy trousers and collar, 50 mm reflective chest/arm/leg bands, and thigh cargo pocket, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN",
        "code": "17353:2020",
        "rating": "Type B3"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type O, Class 1"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange/Navy"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2250
      },
      {
        "minQty": 600,
        "unitPriceCents": 2070
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1900
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wc30-w-c30-two-tone-hi-vis-orange-navy-contrast-mining-covera.webp",
        "alt": "VTGS WX-AP-WC30 (W-C30) hi-vis orange/navy two-tone hi-vis orange & navy contrast mining coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WC30.pdf"
  },
  {
    "sku": "WX-AP-WC55",
    "name": "VTGS W-C55 Belted Royal-Blue Yellow/Silver Reflective Terminal Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-C55) from 250 gsm 100% cotton or T/C 65/35 3/1 twill. Engineered with 50 mm yellow-silver reflective bands across waist, sleeves, and ankles, integrated front metal-buckle belt, left-arm pen pocket, and reinforced seat, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN",
        "code": "17353:2020",
        "rating": "Type B3"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type O, Class 1"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Royal Blue/Yellow-Silver"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2190
      },
      {
        "minQty": 600,
        "unitPriceCents": 2020
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1850
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wc55-w-c55-belted-royal-blue-yellow-silver-reflective-termina.webp",
        "alt": "VTGS WX-AP-WC55 (W-C55) royal blue/yellow-silver belted royal-blue yellow/silver reflective terminal coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WC55.pdf"
  },
  {
    "sku": "WX-AP-WB09",
    "name": "VTGS W-B09 Two-Piece FDI Factory Technician Jacket & Elastic-Waist Trouser Set",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-B09) from 235–255 gsm 100% cotton or T/C 65/35 twill (TH-Y-265). Engineered with concealed-zip technical blouson with 2 chest pockets paired with side-elasticated work trousers featuring leg utility pocket and double-needle seam construction, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Steel Blue"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1790
      },
      {
        "minQty": 600,
        "unitPriceCents": 1650
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1510
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wb09-w-b09-two-piece-fdi-factory-technician-jacket-elastic-wa.webp",
        "alt": "VTGS WX-AP-WB09 (W-B09) steel blue two-piece fdi factory technician jacket & elastic-waist trouser set studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WB09.pdf"
  },
  {
    "sku": "WX-AP-WB10",
    "name": "VTGS W-B10 Two-Piece Supervisor Hidden-Button Blouson & Tailored Trouser Set",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-B10) from 235 gsm breathable CVC 60/40 or 100% cotton twill (TH-Y-350). Engineered with concealed button-placket supervisor jacket with left-sleeve pen divider and tailored flat-front work trousers with welt rear pocket, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Slate Blue"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1820
      },
      {
        "minQty": 600,
        "unitPriceCents": 1680
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1540
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wb10-w-b10-two-piece-supervisor-hidden-button-blouson-tailore.webp",
        "alt": "VTGS WX-AP-WB10 (W-B10) slate blue two-piece supervisor hidden-button blouson & tailored trouser set studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WB10.pdf"
  },
  {
    "sku": "WX-AP-WB11",
    "name": "VTGS W-B11 Four-Pocket Brass-Snap Work Jacket & Cargo Trouser Set",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-B11) from 250 gsm heavy-duty cotton or T/C 65/35 3/1 twill. Engineered with 4-pocket front utility jacket with heavy brass snap closures paired with side-elastic cargo trousers equipped with dual bellowed thigh pockets, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Industrial Blue"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1890
      },
      {
        "minQty": 600,
        "unitPriceCents": 1740
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1590
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wb11-w-b11-four-pocket-brass-snap-work-jacket-cargo-trouser-s.webp",
        "alt": "VTGS WX-AP-WB11 (W-B11) industrial blue four-pocket brass-snap work jacket & cargo trouser set studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WB11.pdf"
  },
  {
    "sku": "WX-AP-WB12",
    "name": "VTGS W-B12 Two-Piece Hi-Vis Orange 50mm Reflective Power-Utility Suit",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-B12) from 245 gsm cotton / poly-cotton orange twill with 50 mm reflective tape. Engineered with concealed-zip jacket with chest, shoulder, and arm reflective bands plus matching twin-band reflective utility trousers for electrical grid and telecom crews, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN",
        "code": "17353:2020",
        "rating": "Type B3"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type O, Class 1"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2080
      },
      {
        "minQty": 600,
        "unitPriceCents": 1920
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1760
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wb12-w-b12-two-piece-hi-vis-orange-50mm-reflective-power-util.webp",
        "alt": "VTGS WX-AP-WB12 (W-B12) hi-vis orange two-piece hi-vis orange 50mm reflective power-utility suit studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WB12.pdf"
  },
  {
    "sku": "WX-AP-WB13",
    "name": "VTGS W-B13 Two-Piece Dark Navy Yellow/Silver Reflective Engineering Suit",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-B13) from 250 gsm T/C 65/35 or 100% cotton twill. Engineered with 50 mm yellow-silver contrast reflective bands across shoulders, chest, sleeves, and trouser legs, fitted waistband hem, and thigh tool pocket, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN",
        "code": "17353:2020",
        "rating": "Type B3"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type O, Class 1"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Dark Navy/Yellow-Silver"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2090
      },
      {
        "minQty": 600,
        "unitPriceCents": 1930
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1770
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wb13-w-b13-two-piece-dark-navy-yellow-silver-reflective-engin.webp",
        "alt": "VTGS WX-AP-WB13 (W-B13) dark navy/yellow-silver two-piece dark navy yellow/silver reflective engineering suit studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WB13.pdf"
  },
  {
    "sku": "WX-AP-WB18",
    "name": "VTGS W-B18 Two-Piece Deep-Navy Silver-Reflective Heavy Maintenance Suit",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-B18) from 250 gsm oil-hiding dark navy T/C 65/35 or cotton twill. Engineered with 50 mm silver retroreflective tape on shoulders, upper sleeves, and calves, button cuffs, 4 front jacket pockets, and bar-tacked side-elastic trousers, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN",
        "code": "17353:2020",
        "rating": "Type B3"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type O, Class 1"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Deep Navy"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2060
      },
      {
        "minQty": 600,
        "unitPriceCents": 1900
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1740
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wb18-w-b18-two-piece-deep-navy-silver-reflective-heavy-mainte.webp",
        "alt": "VTGS WX-AP-WB18 (W-B18) deep navy two-piece deep-navy silver-reflective heavy maintenance suit studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WB18.pdf"
  },
  {
    "sku": "WX-AP-WF01",
    "name": "VTGS W-F01 88/12 Cotton-Nylon Twin-Band FR Coverall with Velcro Cuffs",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-F01) from 250 gsm 88% cotton / 12% high-tenacity nylon FR twill. Engineered with double-row FR reflective tape on sleeves, waist, and legs, aramid thread construction, hook-and-loop wrist/ankle tabs, and two-way brass zipper, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN ISO",
        "code": "11612:2015",
        "rating": "A1 B1 C1 E1 F1"
      },
      {
        "body": "EN ISO",
        "code": "11611:2015",
        "rating": "Class 1 A1"
      },
      {
        "body": "NFPA",
        "code": "2112:2018"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Dark Navy"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 3720
      },
      {
        "minQty": 600,
        "unitPriceCents": 3480
      },
      {
        "minQty": 1200,
        "unitPriceCents": 3250
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wf01-w-f01-88-12-cotton-nylon-twin-band-fr-coverall-with-velc.webp",
        "alt": "VTGS WX-AP-WF01 (W-F01) dark navy 88/12 cotton-nylon twin-band fr coverall with velcro cuffs studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WF01.pdf"
  },
  {
    "sku": "WX-AP-WF07",
    "name": "VTGS W-F07 88/12 Flame-Resistant Royal-Blue Petrochemical Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-F07) from 250 gsm 88% cotton / 12% nylon flame-resistant twill. Engineered with 50 mm FR reflective bands across chest, shoulders, arms, and knees, concealed brass chest-pocket zippers, pass-through side access, and protective storm placket, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN ISO",
        "code": "11612:2015",
        "rating": "A1 B1 C1 E1 F1"
      },
      {
        "body": "EN ISO",
        "code": "11611:2015",
        "rating": "Class 1 A1"
      },
      {
        "body": "NFPA",
        "code": "2112:2018"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Royal Blue"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 3690
      },
      {
        "minQty": 600,
        "unitPriceCents": 3450
      },
      {
        "minQty": 1200,
        "unitPriceCents": 3220
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-wf07-w-f07-88-12-flame-resistant-royal-blue-petrochemical-cov.webp",
        "alt": "VTGS WX-AP-WF07 (W-F07) royal blue 88/12 flame-resistant royal-blue petrochemical coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WF07.pdf"
  },
  {
    "sku": "WX-AP-F12",
    "name": "VTGS WX-F12 Offshore Orange 88/12 Arc-Flash & Flash-Fire FR Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-F12) from 250 gsm 88% cotton / 12% nylon FR offshore twill. Engineered with spark-guarded metal chest zippers, concealed snap cuffs, 50 mm FR reflective tape across shoulders, chest, arms, and legs, and aramid bar-tacked stress points, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "11612:2015",
        "rating": "A1 B1 C1"
      },
      {
        "body": "EN",
        "code": "1149-5:2018"
      },
      {
        "body": "NFPA",
        "code": "2112:2018"
      },
      {
        "body": "ASTM",
        "code": "F1506-20a",
        "rating": "CAT 2 · 12 cal/cm²"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Offshore Orange"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 3680
      },
      {
        "minQty": 600,
        "unitPriceCents": 3440
      },
      {
        "minQty": 1200,
        "unitPriceCents": 3210
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-f12-wx-f12-offshore-orange-88-12-arc-flash-flash-fire-fr-cov.webp",
        "alt": "VTGS WX-AP-F12 (WX-F12) offshore orange offshore orange 88/12 arc-flash & flash-fire fr coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-F12.pdf"
  },
  {
    "sku": "WX-AP-S18",
    "name": "VTGS WX-S18 CAT-2 12 cal/cm² 88/12 Arc-Flash Utility FR Work Shirt",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-S18) from 240 gsm 88% cotton / 12% nylon arc-rated FR twill (ATPV 12 cal/cm²). Engineered with button-down collar, thermally stable melamine buttons, two-button adjustable cuffs, and dual button-flap chest pockets with left pen slot, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "11612:2015",
        "rating": "A1 B1 C1"
      },
      {
        "body": "EN",
        "code": "1149-5:2018"
      },
      {
        "body": "NFPA",
        "code": "2112:2018"
      },
      {
        "body": "ASTM",
        "code": "F1506-20a",
        "rating": "CAT 2 · 12 cal/cm²"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Slate Navy"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2280
      },
      {
        "minQty": 600,
        "unitPriceCents": 2120
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1960
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-s18-wx-s18-cat-2-12-cal-cm-88-12-arc-flash-utility-fr-work-s.webp",
        "alt": "VTGS WX-AP-S18 (WX-S18) slate navy cat-2 12 cal/cm² 88/12 arc-flash utility fr work shirt studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-S18.pdf"
  },
  {
    "sku": "WX-AP-T39",
    "name": "VTGS WX-T39 CAT-2 12 cal/cm² 88/12 Arc-Flash Utility FR Work Trousers",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-T39) from 260 gsm 88% cotton / 12% nylon arc-rated FR twill (ATPV 12 cal/cm²). Engineered with wide belt-loop waistband, heavy brass fly zipper, relaxed front pleats, deep slant hip pockets, and aramid-reinforced rear welt pockets matching WX-S18, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "11612:2015",
        "rating": "A1 B1 C1"
      },
      {
        "body": "EN",
        "code": "1149-5:2018"
      },
      {
        "body": "NFPA",
        "code": "2112:2018"
      },
      {
        "body": "ASTM",
        "code": "F1506-20a",
        "rating": "CAT 2 · 12 cal/cm²"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Dark Navy"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2190
      },
      {
        "minQty": 600,
        "unitPriceCents": 2040
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1890
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-t39-wx-t39-cat-2-12-cal-cm-88-12-arc-flash-utility-fr-work-t.webp",
        "alt": "VTGS WX-AP-T39 (WX-T39) dark navy cat-2 12 cal/cm² 88/12 arc-flash utility fr work trousers studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-T39.pdf"
  },
  {
    "sku": "WX-AP-F13",
    "name": "VTGS WX-F13 Inherent Meta-Aramid High-Heat Petrochemical Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-F13) from 210 gsm inherent meta-aramid flame-resistant plain/twill weave. Engineered with permanent non-washout inherent flame resistance, stand-up throat-guard collar, concealed two-way brass zipper, internal elastic waist, and lightweight moisture transfer, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "11612:2015",
        "rating": "A1+A2 B1 C1 F1"
      },
      {
        "body": "EN",
        "code": "1149-5:2018"
      },
      {
        "body": "NFPA",
        "code": "2112:2018"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      " Charcoal Grey"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 5800
      },
      {
        "minQty": 600,
        "unitPriceCents": 5450
      },
      {
        "minQty": 1200,
        "unitPriceCents": 5100
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-f13-wx-f13-inherent-meta-aramid-high-heat-petrochemical-cove.webp",
        "alt": "VTGS WX-AP-F13 (WX-F13)  charcoal grey inherent meta-aramid high-heat petrochemical coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-F13.pdf"
  },
  {
    "sku": "WX-AP-F15",
    "name": "VTGS WX-F15 Inherent Meta-Aramid 50mm FR-Reflective Offshore Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-F15) from 210 gsm inherent meta-aramid flame-resistant fabric with 50 mm FR tape. Engineered with 50 mm FR retroreflective bands across shoulders, sleeves, and legs, brass-zip right chest pocket, sleeve tool pocket, and Velcro wrist closures, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "11612:2015",
        "rating": "A1+A2 B1 C1 F1"
      },
      {
        "body": "EN",
        "code": "1149-5:2018"
      },
      {
        "body": "NFPA",
        "code": "2112:2018"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Royal Blue"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 5950
      },
      {
        "minQty": 600,
        "unitPriceCents": 5590
      },
      {
        "minQty": 1200,
        "unitPriceCents": 5240
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-f15-wx-f15-inherent-meta-aramid-50mm-fr-reflective-offshore.webp",
        "alt": "VTGS WX-AP-F15 (WX-F15) royal blue inherent meta-aramid 50mm fr-reflective offshore coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-F15.pdf"
  },
  {
    "sku": "WX-AP-J05",
    "name": "VTGS WX-J05 Low-Lint White Twill Quality-Control & Laboratory Coat",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-J05) from 230 gsm low-lint T/C 65/35 or 100% cotton twill (TH-Y-MA1). Engineered with thigh-length notched-lapel QC coat with front button placket, rear walking vent, left chest pen pocket, and 2 oversized lower instrument patch pockets, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Clean White"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1180
      },
      {
        "minQty": 600,
        "unitPriceCents": 1080
      },
      {
        "minQty": 1200,
        "unitPriceCents": 990
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-j05-wx-j05-low-lint-white-twill-quality-control-laboratory-c.webp",
        "alt": "VTGS WX-AP-J05 (WX-J05) clean white low-lint white twill quality-control & laboratory coat studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-J05.pdf"
  },
  {
    "sku": "WX-AP-J06",
    "name": "VTGS WX-J06 Concealed-Placket Technical Assembly & Material-Lab Shop Coat",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-J06) from 235 gsm T/C 65/35 industrial twill (TH-Y-265). Engineered with knee-length protective shop coat with concealed button placket preventing part scratching, chest pocket, and 2 bar-tacked lower tool pockets, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Technical Blue"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1220
      },
      {
        "minQty": 600,
        "unitPriceCents": 1120
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1020
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-j06-wx-j06-concealed-placket-technical-assembly-material-lab.webp",
        "alt": "VTGS WX-AP-J06 (WX-J06) technical blue concealed-placket technical assembly & material-lab shop coat studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-J06.pdf"
  },
  {
    "sku": "WX-AP-J07",
    "name": "VTGS WX-J07 260 gsm Heavy Twill Work Blouson with Reflective Arm Bands",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-J07) from 250–270 gsm heavy cotton / poly-cotton 3/1 twill. Engineered with metal-snap storm placket over front zipper, 2 bellowed chest flap pockets, 2 slant hand pockets, and 50 mm retroreflective upper-arm visibility bands, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN",
        "code": "17353:2020",
        "rating": "Type B3"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type O, Class 1"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Brick Orange"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1450
      },
      {
        "minQty": 600,
        "unitPriceCents": 1330
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1220
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-j07-wx-j07-260-gsm-heavy-twill-work-blouson-with-reflective.webp",
        "alt": "VTGS WX-AP-J07 (WX-J07) brick orange 260 gsm heavy twill work blouson with reflective arm bands studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-J07.pdf"
  },
  {
    "sku": "WX-AP-CH01",
    "name": "VTGS WX-CH01 Double-Breasted Mandarin-Collar Industrial Catering Chef Coat (White)",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-CH01) from 230 gsm stain-releasing CVC 60/40 or T/C 65/35 twill. Engineered with structured mandarin collar, reversible double-breasted 10-button front, turn-back long cuffs, and left-arm thermometer/pen utility pocket, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Crisp White"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1150
      },
      {
        "minQty": 600,
        "unitPriceCents": 1050
      },
      {
        "minQty": 1200,
        "unitPriceCents": 960
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-ch01-wx-ch01-double-breasted-mandarin-collar-industrial-cater.webp",
        "alt": "VTGS WX-AP-CH01 (WX-CH01) crisp white double-breasted mandarin-collar industrial catering chef coat (white) studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-CH01.pdf"
  },
  {
    "sku": "WX-AP-CH02",
    "name": "VTGS WX-CH02 Colorfast Black Double-Breasted Executive Catering Chef Coat",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-CH02) from 230 gsm high-colorfastness CVC 60/40 or T/C 65/35 twill (ISO 105-C06). Engineered with mandarin stand collar, double-breasted button closure concealing oil/spice splashes, and left-sleeve thermometer pocket for industrial and airline catering, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Jet Black"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1180
      },
      {
        "minQty": 600,
        "unitPriceCents": 1080
      },
      {
        "minQty": 1200,
        "unitPriceCents": 990
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-ch02-wx-ch02-colorfast-black-double-breasted-executive-cateri.webp",
        "alt": "VTGS WX-AP-CH02 (WX-CH02) jet black colorfast black double-breasted executive catering chef coat studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-CH02.pdf"
  },
  {
    "sku": "WX-AP-S03",
    "name": "VTGS WX-S03 Two-Tone Hi-Vis Orange & Navy Mining Site Long-Sleeve Shirt",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-S03) from 195–235 gsm 100% cotton or T/C 65/35 twill (TH-Y-107). Engineered with 360-degree 50 mm silver retroreflective torso and biceps bands, dual button-flap chest pockets, and soil-hiding navy collar, cuffs, and lower body, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange/Navy"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1290
      },
      {
        "minQty": 600,
        "unitPriceCents": 1180
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1080
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-s03-wx-s03-two-tone-hi-vis-orange-navy-mining-site-long-slee.webp",
        "alt": "VTGS WX-AP-S03 (WX-S03) hi-vis orange/navy two-tone hi-vis orange & navy mining site long-sleeve shirt studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-S03.pdf"
  },
  {
    "sku": "WX-AP-S04",
    "name": "VTGS WX-S04 Two-Tone Hi-Vis Yellow & Navy Civil-Site Engineer Shirt",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-S04) from 195–235 gsm breathable cotton or T/C 65/35 twill. Engineered with fluorescent yellow upper body with 50 mm reflective chest, back, and sleeve bands, pen-slot chest flap pockets, and double-needle shoulder yokes, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Yellow/Navy"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1290
      },
      {
        "minQty": 600,
        "unitPriceCents": 1180
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1080
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-s04-wx-s04-two-tone-hi-vis-yellow-navy-civil-site-engineer-s.webp",
        "alt": "VTGS WX-AP-S04 (WX-S04) hi-vis yellow/navy two-tone hi-vis yellow & navy civil-site engineer shirt studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-S04.pdf"
  },
  {
    "sku": "WX-AP-S02",
    "name": "VTGS WX-S02 Yarn-Dyed Blue Plaid Field-Service & Logistics Work Shirt",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-S02) from 175 gsm yarn-dyed cotton/poly twill check fabric. Engineered with colorfast pre-dyed yarn construction, structured spread collar, button cuffs, left chest utility pocket, and wrinkle-resistant easy-care finish, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Blue Yarn-Dyed Plaid"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1090
      },
      {
        "minQty": 600,
        "unitPriceCents": 990
      },
      {
        "minQty": 1200,
        "unitPriceCents": 910
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-s02-wx-s02-yarn-dyed-blue-plaid-field-service-logistics-work.webp",
        "alt": "VTGS WX-AP-S02 (WX-S02) blue yarn-dyed plaid yarn-dyed blue plaid field-service & logistics work shirt studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-S02.pdf"
  },
  {
    "sku": "WX-AP-S09",
    "name": "VTGS WX-S09 Short-Sleeve Epaulette Site-Commander & Supervisor Khaki Shirt",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-S09) from 195 gsm CVC 60/40 or T/C 65/35 tropical twill (TH-Y-107). Engineered with buttoned shoulder epaulettes, dual box-pleated chest flap pockets with pen slot, and breathable straight-hem cut for tropical project management, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Sand Khaki"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1050
      },
      {
        "minQty": 600,
        "unitPriceCents": 960
      },
      {
        "minQty": 1200,
        "unitPriceCents": 880
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-s09-wx-s09-short-sleeve-epaulette-site-commander-supervisor.webp",
        "alt": "VTGS WX-AP-S09 (WX-S09) sand khaki short-sleeve epaulette site-commander & supervisor khaki shirt studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-S09.pdf"
  },
  {
    "sku": "WX-AP-S05",
    "name": "VTGS WX-S05 170 gsm Birdseye-Mesh Short-Sleeve Tri-Tone Hi-Vis Crew Tee",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-S05) from 160–180 gsm 100% polyester moisture-wicking birdseye mesh. Engineered with vertical 50 mm shoulder reflective stripes and dual 360-degree torso bands over breathable quick-dry 4-way stretch birdseye knit, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Yellow/Grey/Red"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 740
      },
      {
        "minQty": 1500,
        "unitPriceCents": 670
      },
      {
        "minQty": 5000,
        "unitPriceCents": 610
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-s05-wx-s05-170-gsm-birdseye-mesh-short-sleeve-tri-tone-hi-vi.webp",
        "alt": "VTGS WX-AP-S05 (WX-S05) hi-vis yellow/grey/red 170 gsm birdseye-mesh short-sleeve tri-tone hi-vis crew tee studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-S05.pdf"
  },
  {
    "sku": "WX-AP-S06",
    "name": "VTGS WX-S06 Long-Sleeve Hi-Vis Orange Birdseye Sun-Shield Reflective Tee",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-S06) from 175 gsm moisture-wicking birdseye polyester/cotton-back knit. Engineered with rib-knit crew collar and cuffs preventing machine snagging, left chest radio/ID pocket, and 50 mm reflective bands across shoulders, waist, and sleeves, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 840
      },
      {
        "minQty": 1500,
        "unitPriceCents": 760
      },
      {
        "minQty": 5000,
        "unitPriceCents": 690
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-s06-wx-s06-long-sleeve-hi-vis-orange-birdseye-sun-shield-ref.webp",
        "alt": "VTGS WX-AP-S06 (WX-S06) hi-vis orange long-sleeve hi-vis orange birdseye sun-shield reflective tee studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-S06.pdf"
  },
  {
    "sku": "WX-AP-T11",
    "name": "VTGS WX-T11 270 gsm Heavy Twill Multi-Pocket Mechanics Bib Overall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-T11) from 260–280 gsm 100% cotton or T/C 65/35 heavy twill (TH-Y-169). Engineered with wide adjustable webbing shoulder straps, chest bib pocket, 2 slant hip pockets, 2 thigh cargo flap pockets, button side-waist adjusters, and elastic back panel, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Olive Charcoal"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1680
      },
      {
        "minQty": 600,
        "unitPriceCents": 1550
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1420
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-t11-wx-t11-270-gsm-heavy-twill-multi-pocket-mechanics-bib-ov.webp",
        "alt": "VTGS WX-AP-T11 (WX-T11) olive charcoal 270 gsm heavy twill multi-pocket mechanics bib overall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-T11.pdf"
  },
  {
    "sku": "WX-AP-T12",
    "name": "VTGS WX-T12 Knee-Reinforced Orange-Piped Technician Bib Overall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-T12) from 265 gsm 65/35 twill with double-layer knee-pad pockets. Engineered with zip-plus-flap compartmentalized bib pocket, ruler sleeve pocket, thigh tool pocket, reinforced knee-pad pouches, and triple-needle felled outer leg seams, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Charcoal/Orange Piping"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1760
      },
      {
        "minQty": 600,
        "unitPriceCents": 1620
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1490
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-t12-wx-t12-knee-reinforced-orange-piped-technician-bib-overa.webp",
        "alt": "VTGS WX-AP-T12 (WX-T12) charcoal/orange piping knee-reinforced orange-piped technician bib overall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-T12.pdf"
  },
  {
    "sku": "WX-AP-T13",
    "name": "VTGS WX-T13 600D Oxford-Knee European Ergonomic Grey/Black Bib Overall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-T13) from 265 gsm twill reinforced with 600D abrasion-resistant black Oxford knee panels. Engineered with multi-slot smartphone/pen bib organizer, bellowed thigh tool holsters, heavy elastic suspenders with impact-polymer buckles, and articulated 600D knees, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Slate Grey/Black/Orange"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1850
      },
      {
        "minQty": 600,
        "unitPriceCents": 1700
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1560
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-t13-wx-t13-600d-oxford-knee-european-ergonomic-grey-black-bi.webp",
        "alt": "VTGS WX-AP-T13 (WX-T13) slate grey/black/orange 600d oxford-knee european ergonomic grey/black bib overall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-T13.pdf"
  },
  {
    "sku": "WX-AP-T14",
    "name": "VTGS WX-T14 Hi-Vis Fluorescent Yellow & Black-Knee Reflective Bib Overall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-T14) from 250 gsm fluorescent poly-cotton twill with soil-shielding black Oxford knees and cuffs. Engineered with 50 mm retroreflective chest band and twin lower-leg rings, flap chest bib pocket, thigh cargo pocket, and mud-resistant black lower legs, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Yellow/Black"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1890
      },
      {
        "minQty": 600,
        "unitPriceCents": 1740
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1600
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-t14-wx-t14-hi-vis-fluorescent-yellow-black-knee-reflective-b.webp",
        "alt": "VTGS WX-AP-T14 (WX-T14) hi-vis yellow/black hi-vis fluorescent yellow & black-knee reflective bib overall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-T14.pdf"
  },
  {
    "sku": "WX-AP-P04",
    "name": "VTGS WX-P04 300D PU Waterproof Hi-Vis Orange Thermal Winter Parka",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-P04) from 300D PU-coated waterproof fluorescent orange Oxford with quilted insulation. Engineered with hip-covering storm parka length, detachable drawcord hood, internal waist drawcord, 2 chest flap pockets, 2 storm-flap lower cargo pockets, and 50 mm reflective bands, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 3"
      },
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1"
      },
      {
        "body": "EN",
        "code": "342:2017"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 3"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2950
      },
      {
        "minQty": 600,
        "unitPriceCents": 2740
      },
      {
        "minQty": 1200,
        "unitPriceCents": 2520
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-p04-wx-p04-300d-pu-waterproof-hi-vis-orange-thermal-winter-p.webp",
        "alt": "VTGS WX-AP-P04 (WX-P04) hi-vis orange 300d pu waterproof hi-vis orange thermal winter parka studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-P04.pdf"
  },
  {
    "sku": "WX-AP-P11",
    "name": "VTGS WX-P11 Two-Tone Hi-Vis Orange & Black 300D Cold-Storage Parka",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-P11) from 300D PU-coated Oxford in fluorescent orange/black contrast with thermal batting. Engineered with black lower torso and cuffs concealing equipment grease, dual-layer zip-and-snap wind placket, detachable insulated hood, and 4 weatherproof flap pockets, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 3"
      },
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1"
      },
      {
        "body": "EN",
        "code": "342:2017"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 3"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange/Black"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2980
      },
      {
        "minQty": 600,
        "unitPriceCents": 2760
      },
      {
        "minQty": 1200,
        "unitPriceCents": 2540
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-p11-wx-p11-two-tone-hi-vis-orange-black-300d-cold-storage-pa.webp",
        "alt": "VTGS WX-AP-P11 (WX-P11) hi-vis orange/black two-tone hi-vis orange & black 300d cold-storage parka studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-P11.pdf"
  },
  {
    "sku": "WX-AP-P12",
    "name": "VTGS WX-P12 Triple-Trim Orange/Silver Reflective 300D Hi-Vis Bomber Jacket",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-P12) from 300D PU-coated fluorescent yellow Oxford with quilted thermal lining. Engineered with high-contrast orange-bordered 50 mm silver reflective bands across shoulders, torso, and sleeves, detachable hood, and elasticized windproof cuffs and waist, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 3"
      },
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1"
      },
      {
        "body": "EN",
        "code": "342:2017"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 3"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Yellow/Orange-Silver"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2850
      },
      {
        "minQty": 600,
        "unitPriceCents": 2630
      },
      {
        "minQty": 1200,
        "unitPriceCents": 2430
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-p12-wx-p12-triple-trim-orange-silver-reflective-300d-hi-vis.webp",
        "alt": "VTGS WX-AP-P12 (WX-P12) hi-vis yellow/orange-silver triple-trim orange/silver reflective 300d hi-vis bomber jacket studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-P12.pdf"
  },
  {
    "sku": "WX-AP-P13",
    "name": "VTGS WX-P13 Knee-Length Cold-Storage Insulated Navy/Orange Thermal Trench Coat",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-P13) from heavy PU-coated wind/water-resistant Oxford with high-loft quilted thermal wadding. Engineered with below-knee cold-room coat length, insulated drawcord hood, two-way storm-placket zipper, high-visibility orange chest yoke and cargo pockets, and 50 mm sleeve reflectors, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "342:2017",
        "rating": "Cold-Storage Thermal"
      },
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type O, Class 1"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Dark Navy/Hi-Vis Orange"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 3250
      },
      {
        "minQty": 600,
        "unitPriceCents": 3010
      },
      {
        "minQty": 1200,
        "unitPriceCents": 2780
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-p13-wx-p13-knee-length-cold-storage-insulated-navy-orange-th.webp",
        "alt": "VTGS WX-AP-P13 (WX-P13) dark navy/hi-vis orange knee-length cold-storage insulated navy/orange thermal trench coat studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-P13.pdf"
  },
  {
    "sku": "WX-AP-P14",
    "name": "VTGS WX-P14 Two-Piece Sub-Zero Cold-Storage Quilted Parka & Trouser Suit",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-P14) from PU-coated Oxford outer shell with full-length quilted thermal insulation in both jacket and trousers. Engineered with insulated parka with storm placket, 50 mm arm reflectors, and large cargo pockets paired with full-quilted elastic-waist thermal over-trousers with orange side piping, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "342:2017",
        "rating": "Cold-Storage Thermal"
      },
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type O, Class 1"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Dark Navy/Orange Trim"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 3890
      },
      {
        "minQty": 600,
        "unitPriceCents": 3610
      },
      {
        "minQty": 1200,
        "unitPriceCents": 3340
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-p14-wx-p14-two-piece-sub-zero-cold-storage-quilted-parka-tro.webp",
        "alt": "VTGS WX-AP-P14 (WX-P14) dark navy/orange trim two-piece sub-zero cold-storage quilted parka & trouser suit studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-P14.pdf"
  },
  {
    "sku": "WX-AP-P09",
    "name": "VTGS WX-P09 Two-Piece 300D Hi-Vis Yellow Waterproof Insulated Winter Suit",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-P09) from 300D PU-coated fluorescent yellow waterproof Oxford with quilted thermal lining top and bottom. Engineered with detachable-hood Class 3 winter parka plus matching waterproof quilted over-trousers with twin 50 mm calf reflective bands for hydro, rail, and port winter shifts, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 3"
      },
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1"
      },
      {
        "body": "EN",
        "code": "342:2017"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 3"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Yellow"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 3980
      },
      {
        "minQty": 600,
        "unitPriceCents": 3690
      },
      {
        "minQty": 1200,
        "unitPriceCents": 3420
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-p09-wx-p09-two-piece-300d-hi-vis-yellow-waterproof-insulated.webp",
        "alt": "VTGS WX-AP-P09 (WX-P09) hi-vis yellow two-piece 300d hi-vis yellow waterproof insulated winter suit studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-P09.pdf"
  },
  {
    "sku": "WX-AP-DC01",
    "name": "VTGS WX-DC01 45 gsm Spunbond Polypropylene (PP) Hooded Dust-Barrier Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-DC01) from 40–50 gsm breathable spunbond polypropylene (PP) non-woven. Engineered with 3-piece elasticated hood, rib-knit wrist cuffs for secure glove overlap, elasticated waist and ankles, and storm-flap front zipper for dry particulate maintenance, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN",
        "code": "13034:2005+A1:2009",
        "rating": "Type 6 / Particulate Barrier"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 1000,
    "orderIncrement": 50,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "White"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 1000,
        "unitPriceCents": 220
      },
      {
        "minQty": 3000,
        "unitPriceCents": 195
      },
      {
        "minQty": 10000,
        "unitPriceCents": 175
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-dc01-wx-dc01-45-gsm-spunbond-polypropylene-pp-hooded-dust-bar.webp",
        "alt": "VTGS WX-AP-DC01 (WX-DC01) white 45 gsm spunbond polypropylene (pp) hooded dust-barrier coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-DC01.pdf"
  },
  {
    "sku": "WX-AP-DC02",
    "name": "VTGS WX-DC02 50 gsm Tri-Layer SMS Particulate & Light-Splash Hooded Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-DC02) from 45–55 gsm spunbond-meltblown-spunbond (SMS) tri-layer barrier non-woven. Engineered with internal meltblown filtration barrier blocking fine dust and light liquid aerosols, 3-piece respirator-fit hood, knit cuffs, and elasticated ankles, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN",
        "code": "13034:2005+A1:2009",
        "rating": "Type 6 / Particulate Barrier"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 1000,
    "orderIncrement": 50,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "White"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 1000,
        "unitPriceCents": 295
      },
      {
        "minQty": 3000,
        "unitPriceCents": 265
      },
      {
        "minQty": 10000,
        "unitPriceCents": 240
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-dc02-wx-dc02-50-gsm-tri-layer-sms-particulate-light-splash-ho.webp",
        "alt": "VTGS WX-AP-DC02 (WX-DC02) white 50 gsm tri-layer sms particulate & light-splash hooded coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-DC02.pdf"
  },
  {
    "sku": "WX-AP-DC03",
    "name": "VTGS WX-DC03 60 gsm Microporous Film (SF) Low-Lint Chemical-Splash Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-DC03) from 55–65 gsm breathable microporous polyethylene film laminated to non-woven substrate. Engineered with low-linting liquid-tight barrier against paint spray, oils, and light chemical splash while allowing moisture-vapour escape, with knit cuffs and sealed zip flap, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN",
        "code": "13034:2005+A1:2009",
        "rating": "Type 6 / Particulate Barrier"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 1000,
    "orderIncrement": 50,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "White"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 1000,
        "unitPriceCents": 365
      },
      {
        "minQty": 3000,
        "unitPriceCents": 330
      },
      {
        "minQty": 10000,
        "unitPriceCents": 295
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-dc03-wx-dc03-60-gsm-microporous-film-sf-low-lint-chemical-spl.webp",
        "alt": "VTGS WX-AP-DC03 (WX-DC03) white 60 gsm microporous film (sf) low-lint chemical-splash coverall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-DC03.pdf"
  },
  {
    "sku": "WX-AP-RC001",
    "name": "VTGS WX-RC001 HF-Welded Heavy PVC/Polyester Two-Piece Industrial Rain Suit",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RC001) from heavy-duty PVC-coated polyester with 100% high-frequency heat-welded seams. Engineered with hooded rain jacket with snap storm flap, back ventilation cape, and 2 lower flap pockets paired with elastic-waist waterproof over-trousers (20 sets/carton), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1 Waterproof"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ASTM",
        "code": "D3393",
        "rating": "Coated Waterproof Fabric"
      }
    ],
    "uom": "piece",
    "moq": 400,
    "orderIncrement": 20,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colors": [
      "Signal Yellow"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 400,
        "unitPriceCents": 1190
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1080
      },
      {
        "minQty": 4000,
        "unitPriceCents": 980
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rc001-wx-rc001-hf-welded-heavy-pvc-polyester-two-piece-industr.webp",
        "alt": "VTGS WX-AP-RC001 (WX-RC001) signal yellow hf-welded heavy pvc/polyester two-piece industrial rain suit studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC001.pdf"
  },
  {
    "sku": "WX-AP-RC002",
    "name": "VTGS WX-RC002 HF-Welded PVC/Polyester Knee-Length Security & Yard Trench Raincoat",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RC002) from abrasion-resistant PVC-coated polyester with HF-welded needle-free seams. Engineered with below-knee storm trench length, attached drawcord hood, snap wind placket, vented rear yoke, and 2 waterproof flap pockets (25 pcs/carton), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1 Waterproof"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ASTM",
        "code": "D3393",
        "rating": "Coated Waterproof Fabric"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 25,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colors": [
      "Signal Yellow"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 1050
      },
      {
        "minQty": 1500,
        "unitPriceCents": 960
      },
      {
        "minQty": 5000,
        "unitPriceCents": 870
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rc002-wx-rc002-hf-welded-pvc-polyester-knee-length-security-ya.webp",
        "alt": "VTGS WX-AP-RC002 (WX-RC002) signal yellow hf-welded pvc/polyester knee-length security & yard trench raincoat studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC002.pdf"
  },
  {
    "sku": "WX-AP-RC003",
    "name": "VTGS WX-RC003 HF-Welded Mid-Thigh Heavy PVC/Polyester Deck Rain Jacket",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RC003) from tear-resistant PVC-coated polyester with HF heat-welded seams. Engineered with agile mid-thigh jacket cut for cargo handling, drawcord storm hood, snap-over-zip waterproof placket, and 2 covered utility pockets (30 pcs/carton), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1 Waterproof"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ASTM",
        "code": "D3393",
        "rating": "Coated Waterproof Fabric"
      }
    ],
    "uom": "piece",
    "moq": 600,
    "orderIncrement": 30,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colors": [
      "Signal Yellow"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 600,
        "unitPriceCents": 960
      },
      {
        "minQty": 1800,
        "unitPriceCents": 880
      },
      {
        "minQty": 6000,
        "unitPriceCents": 790
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rc003-wx-rc003-hf-welded-mid-thigh-heavy-pvc-polyester-deck-ra.webp",
        "alt": "VTGS WX-AP-RC003 (WX-RC003) signal yellow hf-welded mid-thigh heavy pvc/polyester deck rain jacket studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC003.pdf"
  },
  {
    "sku": "WX-AP-RC003R",
    "name": "VTGS WX-RC003R HF-Welded PVC/Polyester Rain Jacket with Heat-Fused Reflective Bands",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RC003R) from heavy PVC-coated polyester with 20 mm heat-welded retroreflective chest, back, and sleeve bands. Engineered with 100% needle-free HF-welded waterproof construction, underarm and rear airflow vents, attached drawcord hood, and 2 storm-flap pockets (30 pcs/carton), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1"
      },
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 3"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 3"
      }
    ],
    "uom": "piece",
    "moq": 600,
    "orderIncrement": 30,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colors": [
      "Signal Yellow/Reflective"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 600,
        "unitPriceCents": 1090
      },
      {
        "minQty": 1800,
        "unitPriceCents": 990
      },
      {
        "minQty": 6000,
        "unitPriceCents": 900
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rc003r-wx-rc003r-hf-welded-pvc-polyester-rain-jacket-with-heat.webp",
        "alt": "VTGS WX-AP-RC003R (WX-RC003R) signal yellow/reflective hf-welded pvc/polyester rain jacket with heat-fused reflective bands studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC003R.pdf"
  },
  {
    "sku": "WX-AP-RC001BR",
    "name": "VTGS WX-RC001BR Offshore & Port Heavy PVC Jacket + Bib-Trouser Reflective Rain Set",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RC001BR) from heavy PVC-coated polyester with 50 mm retroreflective bands on shoulders, torso, arms, and legs. Engineered with storm rain jacket paired with chest-high suspender bib rain pants preventing pressure-wash and wave splashback (20 sets/carton), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1"
      },
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 3"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 3"
      }
    ],
    "uom": "piece",
    "moq": 400,
    "orderIncrement": 20,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colors": [
      "Signal Yellow/50mm Hi-Vis"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 400,
        "unitPriceCents": 1480
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1350
      },
      {
        "minQty": 4000,
        "unitPriceCents": 1230
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rc001br-wx-rc001br-offshore-port-heavy-pvc-jacket-bib-trouser-re.webp",
        "alt": "VTGS WX-AP-RC001BR (WX-RC001BR) signal yellow/50mm hi-vis offshore & port heavy pvc jacket + bib-trouser reflective rain set studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC001BR.pdf"
  },
  {
    "sku": "WX-AP-RC102",
    "name": "VTGS WX-RC102 HF-Welded Heavy PVC Rapid-Donning Industrial Rain Poncho",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RC102) from heavy waterproof PVC/polyester with high-frequency welded seams. Engineered with full-coverage poncho fitting over tool backpacks, side snap-button sleeve forming, attached drawcord hood, and compact cabin storage fold (25 pcs/carton), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1 Waterproof"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ASTM",
        "code": "D3393",
        "rating": "Coated Waterproof Fabric"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 25,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colors": [
      "Signal Yellow"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 790
      },
      {
        "minQty": 1500,
        "unitPriceCents": 720
      },
      {
        "minQty": 5000,
        "unitPriceCents": 650
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rc102-wx-rc102-hf-welded-heavy-pvc-rapid-donning-industrial-ra.webp",
        "alt": "VTGS WX-AP-RC102 (WX-RC102) signal yellow hf-welded heavy pvc rapid-donning industrial rain poncho studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC102.pdf"
  },
  {
    "sku": "WX-AP-RC032",
    "name": "VTGS WX-RC032 170T PVC/Polyester Mesh-Lined Navy Executive & Patrol Trench Raincoat",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RC032) from flexible 170T PVC-coated polyester with breathable inner back mesh lining. Engineered with knee-length navy coat for site engineers and gate security, rear thermal exhaust vent, storm-flap zipper, elastic storm cuffs, and 2 flap pockets (25 pcs/carton), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1 Waterproof"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ASTM",
        "code": "D3393",
        "rating": "Coated Waterproof Fabric"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 25,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colors": [
      "Dark Navy"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 1120
      },
      {
        "minQty": 1500,
        "unitPriceCents": 1020
      },
      {
        "minQty": 5000,
        "unitPriceCents": 930
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rc032-wx-rc032-170t-pvc-polyester-mesh-lined-navy-executive-pa.webp",
        "alt": "VTGS WX-AP-RC032 (WX-RC032) dark navy 170t pvc/polyester mesh-lined navy executive & patrol trench raincoat studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC032.pdf"
  },
  {
    "sku": "WX-AP-RC031",
    "name": "VTGS WX-RC031 170T Seam-Sealed Navy Two-Piece Mesh-Vented Industrial Rain Suit",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RC031) from lightweight 170T PVC-coated polyester with internal hot-air tape-sealed seams. Engineered with mesh-lined vented rain jacket with drawcord hem and storm hood paired with elastic-waist waterproof over-trousers (20 sets/carton), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1 Waterproof"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ASTM",
        "code": "D3393",
        "rating": "Coated Waterproof Fabric"
      }
    ],
    "uom": "piece",
    "moq": 400,
    "orderIncrement": 20,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colors": [
      "Dark Navy"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 400,
        "unitPriceCents": 1240
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1130
      },
      {
        "minQty": 4000,
        "unitPriceCents": 1030
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rc031-wx-rc031-170t-seam-sealed-navy-two-piece-mesh-vented-ind.webp",
        "alt": "VTGS WX-AP-RC031 (WX-RC031) dark navy 170t seam-sealed navy two-piece mesh-vented industrial rain suit studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC031.pdf"
  },
  {
    "sku": "WX-AP-RC031R",
    "name": "VTGS WX-RC031R 170T Seam-Sealed Navy 50mm-Reflective Two-Piece Technical Rain Suit",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RC031R) from 170T PVC-coated polyester with tape-sealed seams and 50 mm chest, back, arm, and leg reflectors. Engineered with anti-billow drawcord waist for elevated work, mesh-lined back vent, double storm-flap zipper, and 2 covered pockets (20 sets/carton), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1"
      },
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 3"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 3"
      }
    ],
    "uom": "piece",
    "moq": 400,
    "orderIncrement": 20,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colors": [
      "Dark Navy/Reflective"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 400,
        "unitPriceCents": 1380
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1260
      },
      {
        "minQty": 4000,
        "unitPriceCents": 1150
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rc031r-wx-rc031r-170t-seam-sealed-navy-50mm-reflective-two-piec.webp",
        "alt": "VTGS WX-AP-RC031R (WX-RC031R) dark navy/reflective 170t seam-sealed navy 50mm-reflective two-piece technical rain suit studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC031R.pdf"
  },
  {
    "sku": "WX-AP-RC401",
    "name": "VTGS WX-RC401 Ultralight Stretch-PU/Polyester Seam-Taped Technical Rain Suit",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RC401) from quiet, flexible polyurethane (PU) elastomer laminated to tricot polyester knit. Engineered with high-collar wind guard with roll-away concealed hood, PU-taped waterproof seams, soft low-noise drape, and 2 storm-flap pockets (20 sets/carton), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1 Waterproof"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ASTM",
        "code": "D3393",
        "rating": "Coated Waterproof Fabric"
      }
    ],
    "uom": "piece",
    "moq": 400,
    "orderIncrement": 20,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colors": [
      "Technical Black"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 400,
        "unitPriceCents": 1650
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1510
      },
      {
        "minQty": 4000,
        "unitPriceCents": 1380
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rc401-wx-rc401-ultralight-stretch-pu-polyester-seam-taped-tech.webp",
        "alt": "VTGS WX-AP-RC401 (WX-RC401) technical black ultralight stretch-pu/polyester seam-taped technical rain suit studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC401.pdf"
  },
  {
    "sku": "WX-AP-RC401R",
    "name": "VTGS WX-RC401R Hi-Vis Lime Stretch-PU Twin-Reflective Airport & Highway Rain Suit",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RC401R) from fluorescent lime PU-coated polyester stretch knit with dual parallel reflective bands. Engineered with twin 50 mm reflective stripes across chest, back, sleeves, and legs, concealable collar hood, and PU-taped seams for extended wet shifts (20 sets/carton), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1"
      },
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 3"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 3"
      }
    ],
    "uom": "piece",
    "moq": 400,
    "orderIncrement": 20,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colors": [
      "Hi-Vis Lime Green"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 400,
        "unitPriceCents": 1790
      },
      {
        "minQty": 1200,
        "unitPriceCents": 1640
      },
      {
        "minQty": 4000,
        "unitPriceCents": 1490
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rc401r-wx-rc401r-hi-vis-lime-stretch-pu-twin-reflective-airport.webp",
        "alt": "VTGS WX-AP-RC401R (WX-RC401R) hi-vis lime green hi-vis lime stretch-pu twin-reflective airport & highway rain suit studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC401R.pdf"
  },
  {
    "sku": "WX-AP-RC501",
    "name": "VTGS WX-RC501 Tri-Layer PVC/Polyester/PVC Flame-Resistant One-Piece Rain Overall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RC501) from self-extinguishing 3-ply PVC/polyester/PVC flame- and light-chemical-resistant laminate. Engineered with one-piece hooded splash overall with concealed snap storm placket and heavy HF-welded seams for refinery turnarounds and tank cleaning (20 pcs/carton), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1"
      },
      {
        "body": "EN ISO",
        "code": "14116:2015",
        "rating": "Index 3"
      },
      {
        "body": "ASTM",
        "code": "D6413",
        "rating": "Flame-Resistant Rainwear"
      }
    ],
    "uom": "piece",
    "moq": 400,
    "orderIncrement": 20,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colors": [
      "Olive Green"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 400,
        "unitPriceCents": 2380
      },
      {
        "minQty": 1200,
        "unitPriceCents": 2190
      },
      {
        "minQty": 4000,
        "unitPriceCents": 1990
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rc501-wx-rc501-tri-layer-pvc-polyester-pvc-flame-resistant-one.webp",
        "alt": "VTGS WX-AP-RC501 (WX-RC501) olive green tri-layer pvc/polyester/pvc flame-resistant one-piece rain overall studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC501.pdf"
  },
  {
    "sku": "WX-AP-RF002",
    "name": "VTGS WX-RF002 120 gsm Warp-Knit V-Neck Shoulder & Waist Reflective Safety Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF002) from 120 gsm 100% polyester warp-knit with black bias binding. Engineered with hook-and-loop front closure, 2 vertical 50 mm shoulder reflective stripes, and 1 360-degree horizontal waist band, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Lime"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 290
      },
      {
        "minQty": 1500,
        "unitPriceCents": 255
      },
      {
        "minQty": 5000,
        "unitPriceCents": 225
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf002-wx-rf002-120-gsm-warp-knit-v-neck-shoulder-waist-reflect.webp",
        "alt": "VTGS WX-AP-RF002 (WX-RF002) hi-vis lime 120 gsm warp-knit v-neck shoulder & waist reflective safety vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF002.pdf"
  },
  {
    "sku": "WX-AP-RF003",
    "name": "VTGS WX-RF003 120 gsm Class-2 Four-Band Hi-Vis Lime Velcro Safety Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF003) from 120 gsm fluorescent lime 100% polyester warp-knit. Engineered with front Velcro closure, 2 vertical 50 mm shoulder reflective bands, and 2 full 360-degree horizontal torso reflective rings, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Lime"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 310
      },
      {
        "minQty": 1500,
        "unitPriceCents": 275
      },
      {
        "minQty": 5000,
        "unitPriceCents": 240
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf003-wx-rf003-120-gsm-class-2-four-band-hi-vis-lime-velcro-sa.webp",
        "alt": "VTGS WX-AP-RF003 (WX-RF003) hi-vis lime 120 gsm class-2 four-band hi-vis lime velcro safety vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF003.pdf"
  },
  {
    "sku": "WX-AP-RF005",
    "name": "VTGS WX-RF005 120 gsm Round-Neck Twin-Torso Reflective Roadway Vest (Orange)",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF005) from 120 gsm fluorescent orange 100% polyester warp-knit. Engineered with high-neck crew profile with front/side hook-and-loop closure and dual 50 mm horizontal retroreflective torso bands, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 305
      },
      {
        "minQty": 1500,
        "unitPriceCents": 270
      },
      {
        "minQty": 5000,
        "unitPriceCents": 235
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf005-wx-rf005-120-gsm-round-neck-twin-torso-reflective-roadwa.webp",
        "alt": "VTGS WX-AP-RF005 (WX-RF005) hi-vis orange 120 gsm round-neck twin-torso reflective roadway vest (orange) studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF005.pdf"
  },
  {
    "sku": "WX-AP-RF006",
    "name": "VTGS WX-RF006 Lightweight 25mm Twin-Band Black-Trimmed Visitor Safety Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF006) from 120 gsm 100% polyester warp-knit with soil-resistant black edge binding. Engineered with quick-release Velcro front closure and dual 25 mm silver reflective horizontal bands for plant visitors and warehouse picking, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 265
      },
      {
        "minQty": 1500,
        "unitPriceCents": 235
      },
      {
        "minQty": 5000,
        "unitPriceCents": 205
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf006-wx-rf006-lightweight-25mm-twin-band-black-trimmed-visito.webp",
        "alt": "VTGS WX-AP-RF006 (WX-RF006) hi-vis orange lightweight 25mm twin-band black-trimmed visitor safety vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF006.pdf"
  },
  {
    "sku": "WX-AP-RF009",
    "name": "VTGS WX-RF009 Hi-Vis Orange Contrast Yellow/Silver Twin-Band Safety Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF009) from 120 gsm 100% polyester warp-knit. Engineered with Velcro front fastening and dual 50 mm yellow-silver-yellow triple-trim contrast reflective torso bands, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange/Yellow-Silver"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 315
      },
      {
        "minQty": 1500,
        "unitPriceCents": 280
      },
      {
        "minQty": 5000,
        "unitPriceCents": 245
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf009-wx-rf009-hi-vis-orange-contrast-yellow-silver-twin-band.webp",
        "alt": "VTGS WX-AP-RF009 (WX-RF009) hi-vis orange/yellow-silver hi-vis orange contrast yellow/silver twin-band safety vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF009.pdf"
  },
  {
    "sku": "WX-AP-RF010",
    "name": "VTGS WX-RF010 Hi-Vis Orange Dual-Width Yellow Reflective Shoulder & Waist Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF010) from 120 gsm 100% polyester warp-knit with black neck/hem binding. Engineered with front Velcro closure combining vertical shoulder reflective stripes with dual horizontal waist reflective bands, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange/Yellow Trim"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 320
      },
      {
        "minQty": 1500,
        "unitPriceCents": 285
      },
      {
        "minQty": 5000,
        "unitPriceCents": 250
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf010-wx-rf010-hi-vis-orange-dual-width-yellow-reflective-shou.webp",
        "alt": "VTGS WX-AP-RF010 (WX-RF010) hi-vis orange/yellow trim hi-vis orange dual-width yellow reflective shoulder & waist vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF010.pdf"
  },
  {
    "sku": "WX-AP-RF011",
    "name": "VTGS WX-RF011 Heavy Oxford Royal-Blue 4-Pocket Technical Inspector Reflective Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF011) from heavy-duty woven Oxford/polyester fabric. Engineered with front zipper closure, 4 3D bellowed utility pockets with ID/pen slots, and 50 mm silver reflective shoulder and twin torso bands, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Royal Blue"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 490
      },
      {
        "minQty": 1500,
        "unitPriceCents": 435
      },
      {
        "minQty": 5000,
        "unitPriceCents": 385
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf011-wx-rf011-heavy-oxford-royal-blue-4-pocket-technical-insp.webp",
        "alt": "VTGS WX-AP-RF011 (WX-RF011) royal blue heavy oxford royal-blue 4-pocket technical inspector reflective vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF011.pdf"
  },
  {
    "sku": "WX-AP-RF012",
    "name": "VTGS WX-RF012 Two-Tone Hi-Vis Lime & Orange-Bordered Zip Surveyor Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF012) from 120 gsm 100% polyester warp-knit. Engineered with full front zipper and 50 mm silver reflective bands mounted on high-contrast fluorescent orange backing across shoulders and torso, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Lime/Orange Trim"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 395
      },
      {
        "minQty": 1500,
        "unitPriceCents": 350
      },
      {
        "minQty": 5000,
        "unitPriceCents": 310
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf012-wx-rf012-two-tone-hi-vis-lime-orange-bordered-zip-survey.webp",
        "alt": "VTGS WX-AP-RF012 (WX-RF012) hi-vis lime/orange trim two-tone hi-vis lime & orange-bordered zip surveyor vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF012.pdf"
  },
  {
    "sku": "WX-AP-RF013",
    "name": "VTGS WX-RF013 Black-Bottom Soil-Shielding Zip Engineer Multi-Pocket Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF013) from 120 gsm 100% polyester with black lower torso panel. Engineered with front zipper, grease-concealing black lower hem with cargo pockets, vertical shoulder reflectors, and 50 mm waist reflective band, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Lime/Black"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 465
      },
      {
        "minQty": 1500,
        "unitPriceCents": 415
      },
      {
        "minQty": 5000,
        "unitPriceCents": 365
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf013-wx-rf013-black-bottom-soil-shielding-zip-engineer-multi.webp",
        "alt": "VTGS WX-AP-RF013 (WX-RF013) hi-vis lime/black black-bottom soil-shielding zip engineer multi-pocket vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF013.pdf"
  },
  {
    "sku": "WX-AP-RF014",
    "name": "VTGS WX-RF014 Hi-Vis Orange Zip Engineer Vest with Clear ID Holder & Cargo Pockets",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF014) from 120 gsm 100% polyester warp-knit. Engineered with heavy-duty front zipper, transparent chest ID badge window, 2 lower flap cargo pockets, and Class-2 50 mm shoulder/torso reflective layout, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 460
      },
      {
        "minQty": 1500,
        "unitPriceCents": 410
      },
      {
        "minQty": 5000,
        "unitPriceCents": 360
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf014-wx-rf014-hi-vis-orange-zip-engineer-vest-with-clear-id-h.webp",
        "alt": "VTGS WX-AP-RF014 (WX-RF014) hi-vis orange hi-vis orange zip engineer vest with clear id holder & cargo pockets studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF014.pdf"
  },
  {
    "sku": "WX-AP-RF015",
    "name": "VTGS WX-RF015 Two-Tone Hi-Vis Lime & Navy Bottom Zip Supervisor Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF015) from 120 gsm 100% polyester two-tone knit. Engineered with zippered front, soil-hiding navy lower body, chest pen/ID organizer, and dual 50 mm horizontal reflective bands, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Lime/Navy"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 465
      },
      {
        "minQty": 1500,
        "unitPriceCents": 415
      },
      {
        "minQty": 5000,
        "unitPriceCents": 365
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf015-wx-rf015-two-tone-hi-vis-lime-navy-bottom-zip-supervisor.webp",
        "alt": "VTGS WX-AP-RF015 (WX-RF015) hi-vis lime/navy two-tone hi-vis lime & navy bottom zip supervisor vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF015.pdf"
  },
  {
    "sku": "WX-AP-RF017",
    "name": "VTGS WX-RF017 Mesh-Shoulder Chequered-Tape HSE Incident-Commander Safety Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF017) from 100% polyester lower shell with ventilated mesh upper shoulders. Engineered with front zipper, radio mic loop, 4 multi-purpose pockets, and 50 mm silver reflective tape paired with technical chequered waist trim, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Lime/Navy Check"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 540
      },
      {
        "minQty": 1500,
        "unitPriceCents": 480
      },
      {
        "minQty": 5000,
        "unitPriceCents": 425
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf017-wx-rf017-mesh-shoulder-chequered-tape-hse-incident-comma.webp",
        "alt": "VTGS WX-AP-RF017 (WX-RF017) hi-vis lime/navy check mesh-shoulder chequered-tape hse incident-commander safety vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF017.pdf"
  },
  {
    "sku": "WX-AP-RF018",
    "name": "VTGS WX-RF018 Color-Matched Zip 4-Flap-Pocket Hi-Vis Yellow Engineer Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF018) from 120–150 gsm woven/warp-knit 100% polyester. Engineered with tonal front zipper, 4 covered 3D box pockets, and 50 mm silver retroreflective bands over shoulders and twin torso rings, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Yellow"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 475
      },
      {
        "minQty": 1500,
        "unitPriceCents": 420
      },
      {
        "minQty": 5000,
        "unitPriceCents": 370
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf018-wx-rf018-color-matched-zip-4-flap-pocket-hi-vis-yellow-e.webp",
        "alt": "VTGS WX-AP-RF018 (WX-RF018) hi-vis yellow color-matched zip 4-flap-pocket hi-vis yellow engineer vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF018.pdf"
  },
  {
    "sku": "WX-AP-RF019",
    "name": "VTGS WX-RF019 Heavy Taslan 6-Zip-Pocket Field Surveyor & Inspection Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF019) from heavy-duty water-repellent Taslan polyester. Engineered with 6 zippered instrument and notebook pockets across front torso with wide 50 mm chest and upper-back reflective panels, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Yellow"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 560
      },
      {
        "minQty": 1500,
        "unitPriceCents": 495
      },
      {
        "minQty": 5000,
        "unitPriceCents": 440
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf019-wx-rf019-heavy-taslan-6-zip-pocket-field-surveyor-inspec.webp",
        "alt": "VTGS WX-AP-RF019 (WX-RF019) hi-vis yellow heavy taslan 6-zip-pocket field surveyor & inspection vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF019.pdf"
  },
  {
    "sku": "WX-AP-RF021",
    "name": "VTGS WX-RF021 Elastic-Side Breathable Red-Orange Mesh Traffic Marshal Tabard",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF021) from open-weave breathable 100% polyester mesh with black binding. Engineered with pull-over tabard cut with dual elastic side straps for over-jacket fit during hot-climate ramp and yard marshalling, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Red-Orange Mesh"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 275
      },
      {
        "minQty": 1500,
        "unitPriceCents": 245
      },
      {
        "minQty": 5000,
        "unitPriceCents": 215
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf021-wx-rf021-elastic-side-breathable-red-orange-mesh-traffic.webp",
        "alt": "VTGS WX-AP-RF021 (WX-RF021) red-orange mesh elastic-side breathable red-orange mesh traffic marshal tabard studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF021.pdf"
  },
  {
    "sku": "WX-AP-RF024",
    "name": "VTGS WX-RF024 Vertical Yellow-Reflective Side-Elastic Orange Mesh Tabard Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF024) from 100% polyester breathable mesh with black edge trim. Engineered with dual full-height vertical 50 mm fluorescent-yellow reflective stripes and elastic side expansion straps, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange Mesh"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 290
      },
      {
        "minQty": 1500,
        "unitPriceCents": 255
      },
      {
        "minQty": 5000,
        "unitPriceCents": 225
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf024-wx-rf024-vertical-yellow-reflective-side-elastic-orange.webp",
        "alt": "VTGS WX-AP-RF024 (WX-RF024) hi-vis orange mesh vertical yellow-reflective side-elastic orange mesh tabard vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF024.pdf"
  },
  {
    "sku": "WX-AP-RF016",
    "name": "VTGS WX-RF016 Compact Lateral-Stripe Black-Bound Hi-Vis Lime Visitor Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF016) from 120 gsm 100% polyester warp-knit. Engineered with V-neck Velcro closure, black perimeter binding, and compact 25 mm lateral chest reflective accents, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Lime"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 255
      },
      {
        "minQty": 1500,
        "unitPriceCents": 225
      },
      {
        "minQty": 5000,
        "unitPriceCents": 195
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf016-wx-rf016-compact-lateral-stripe-black-bound-hi-vis-lime.webp",
        "alt": "VTGS WX-AP-RF016 (WX-RF016) hi-vis lime compact lateral-stripe black-bound hi-vis lime visitor vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF016.pdf"
  },
  {
    "sku": "WX-AP-RF026",
    "name": "VTGS WX-RF026 Vertical Yellow/Silver Triple-Trim Orange Velcro Safety Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF026) from 120 gsm 100% polyester warp-knit with black binding. Engineered with slim ergonomic fit, Velcro front closure, and full-length vertical 50 mm yellow-bordered silver reflective side bands, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 310
      },
      {
        "minQty": 1500,
        "unitPriceCents": 275
      },
      {
        "minQty": 5000,
        "unitPriceCents": 240
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf026-wx-rf026-vertical-yellow-silver-triple-trim-orange-velcr.webp",
        "alt": "VTGS WX-AP-RF026 (WX-RF026) hi-vis orange vertical yellow/silver triple-trim orange velcro safety vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF026.pdf"
  },
  {
    "sku": "WX-AP-RF028",
    "name": "VTGS WX-RF028 Microprismatic PVC 50mm-Tape Zip Hi-Vis Orange Roadway Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF028) from 120 gsm 100% polyester with high-gloss microprismatic PVC reflective tape. Engineered with heavy-duty front zipper, black neck binding, and wet-weather wipe-clean 50 mm PVC prismatic shoulder and waist reflectors, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 360
      },
      {
        "minQty": 1500,
        "unitPriceCents": 320
      },
      {
        "minQty": 5000,
        "unitPriceCents": 280
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf028-wx-rf028-microprismatic-pvc-50mm-tape-zip-hi-vis-orange.webp",
        "alt": "VTGS WX-AP-RF028 (WX-RF028) hi-vis orange microprismatic pvc 50mm-tape zip hi-vis orange roadway vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF028.pdf"
  },
  {
    "sku": "WX-AP-RF029",
    "name": "VTGS WX-RF029 Black-Yoke Anti-Soil Upper & Hi-Vis Yellow Engineer ID Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF029) from heavy polyester two-tone black upper / fluorescent yellow lower body. Engineered with soil-hiding black shoulder yoke for cable/pipe carrying, clear PVC ID pocket, front zipper, and 50 mm shoulder/waist silver reflectors, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Black/Hi-Vis Yellow"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 470
      },
      {
        "minQty": 1500,
        "unitPriceCents": 415
      },
      {
        "minQty": 5000,
        "unitPriceCents": 365
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf029-wx-rf029-black-yoke-anti-soil-upper-hi-vis-yellow-engine.webp",
        "alt": "VTGS WX-AP-RF029 (WX-RF029) black/hi-vis yellow black-yoke anti-soil upper & hi-vis yellow engineer id vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF029.pdf"
  },
  {
    "sku": "WX-AP-RF003M",
    "name": "VTGS WX-RF003M Zip-Front Hi-Vis Orange Class-2 Safety Vest with Clear ID Pocket",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF003M) from 120 gsm 100% polyester warp-knit. Engineered with smooth front zipper, clear chest ID badge sleeve, 2 vertical 50 mm shoulder stripes, and 2 horizontal 360-degree reflective bands, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 350
      },
      {
        "minQty": 1500,
        "unitPriceCents": 310
      },
      {
        "minQty": 5000,
        "unitPriceCents": 275
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf003m-wx-rf003m-zip-front-hi-vis-orange-class-2-safety-vest-wi.webp",
        "alt": "VTGS WX-AP-RF003M (WX-RF003M) hi-vis orange zip-front hi-vis orange class-2 safety vest with clear id pocket studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF003M.pdf"
  },
  {
    "sku": "WX-AP-RF020",
    "name": "VTGS WX-RF020 Stand-Collar Wind-Guard Multi-Pocket Hi-Vis Yellow Utility Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF020) from heavy woven polyester with wind-blocking stand collar. Engineered with full zip through stand-up collar, multiple front box utility pockets, and 50 mm lower-torso and back silver reflective band, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Yellow"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 510
      },
      {
        "minQty": 1500,
        "unitPriceCents": 450
      },
      {
        "minQty": 5000,
        "unitPriceCents": 395
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf020-wx-rf020-stand-collar-wind-guard-multi-pocket-hi-vis-yel.webp",
        "alt": "VTGS WX-AP-RF020 (WX-RF020) hi-vis yellow stand-collar wind-guard multi-pocket hi-vis yellow utility vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF020.pdf"
  },
  {
    "sku": "WX-AP-RF004",
    "name": "VTGS WX-RF004 Slim-Fit Machine-Safe Zip Hi-Vis Orange Yellow/Silver Reflective Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF004) from 120 gsm 100% polyester warp-knit. Engineered with close-fitting snag-resistant zip front with 50 mm yellow-silver contrast shoulder and twin waist reflective bands, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 345
      },
      {
        "minQty": 1500,
        "unitPriceCents": 305
      },
      {
        "minQty": 5000,
        "unitPriceCents": 270
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf004-wx-rf004-slim-fit-machine-safe-zip-hi-vis-orange-yellow.webp",
        "alt": "VTGS WX-AP-RF004 (WX-RF004) hi-vis orange slim-fit machine-safe zip hi-vis orange yellow/silver reflective vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF004.pdf"
  },
  {
    "sku": "WX-AP-RF032",
    "name": "VTGS WX-RF032 Quick-Buckle Front-Clasp Twin-Pocket Hi-Vis Yellow Safety Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF032) from 120 gsm 100% polyester with reinforced black front trim. Engineered with glove-friendly quick-release front buckle/zipper closure, 2 side utility pockets, and 50 mm shoulder plus twin waist reflective bands, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Yellow"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 380
      },
      {
        "minQty": 1500,
        "unitPriceCents": 335
      },
      {
        "minQty": 5000,
        "unitPriceCents": 295
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf032-wx-rf032-quick-buckle-front-clasp-twin-pocket-hi-vis-yel.webp",
        "alt": "VTGS WX-AP-RF032 (WX-RF032) hi-vis yellow quick-buckle front-clasp twin-pocket hi-vis yellow safety vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF032.pdf"
  },
  {
    "sku": "WX-AP-RF030",
    "name": "VTGS WX-RF030 Breathable Full-Mesh Zip Hi-Vis Orange Twin-Pocket Safety Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF030) from 100% ventilated polyester mesh. Engineered with front zipper, 2 lower flap pockets, and 50 mm silver retroreflective bands over shoulders and waist for tropical construction sites, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Orange Mesh"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 340
      },
      {
        "minQty": 1500,
        "unitPriceCents": 300
      },
      {
        "minQty": 5000,
        "unitPriceCents": 265
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf030-wx-rf030-breathable-full-mesh-zip-hi-vis-orange-twin-poc.webp",
        "alt": "VTGS WX-AP-RF030 (WX-RF030) hi-vis orange mesh breathable full-mesh zip hi-vis orange twin-pocket safety vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF030.pdf"
  },
  {
    "sku": "WX-AP-RF033",
    "name": "VTGS WX-RF033 Ventilated Mesh 4-Pocket Contrast-Trimmed Surveyor Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF033) from 100% breathable polyester mesh with bright orange contrast binding. Engineered with zippered front, 4 3D utility pockets, and 50 mm silver reflective tape mounted on red-orange contrast backing, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Lime/Orange Trim"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 450
      },
      {
        "minQty": 1500,
        "unitPriceCents": 400
      },
      {
        "minQty": 5000,
        "unitPriceCents": 350
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf033-wx-rf033-ventilated-mesh-4-pocket-contrast-trimmed-surve.webp",
        "alt": "VTGS WX-AP-RF033 (WX-RF033) hi-vis lime/orange trim ventilated mesh 4-pocket contrast-trimmed surveyor vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF033.pdf"
  },
  {
    "sku": "WX-AP-RF022",
    "name": "VTGS WX-RF022 Wide-Strap V-Cut Microprismatic PVC Mesh Reflective Waistcoat",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF022) from ultralight polyester mesh with 50 mm microprismatic PVC reflective straps. Engineered with open-underarm V-harness cut for maximum summer airflow with Velcro adjustable waist belt, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Lime"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 280
      },
      {
        "minQty": 1500,
        "unitPriceCents": 245
      },
      {
        "minQty": 5000,
        "unitPriceCents": 215
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf022-wx-rf022-wide-strap-v-cut-microprismatic-pvc-mesh-reflec.webp",
        "alt": "VTGS WX-AP-RF022 (WX-RF022) hi-vis lime wide-strap v-cut microprismatic pvc mesh reflective waistcoat studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF022.pdf"
  },
  {
    "sku": "WX-AP-RF025",
    "name": "VTGS WX-RF025 Orange-Piped Prismatic Lime PVC V-Harness Summer Safety Vest",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF025) from ventilated polyester mesh with orange-bound 50 mm lime PVC prismatic reflectors. Engineered with sleeveless open-side V-harness geometry with wide hook-and-loop waist adjustment, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Lime/Orange Edge"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 290
      },
      {
        "minQty": 1500,
        "unitPriceCents": 255
      },
      {
        "minQty": 5000,
        "unitPriceCents": 225
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf025-wx-rf025-orange-piped-prismatic-lime-pvc-v-harness-summe.webp",
        "alt": "VTGS WX-AP-RF025 (WX-RF025) hi-vis lime/orange edge orange-piped prismatic lime pvc v-harness summer safety vest studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF025.pdf"
  },
  {
    "sku": "WX-AP-RF045",
    "name": "VTGS WX-RF045 40mm Elasticated X-Back Adjustable Reflective Suspender Belt",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF045) from 40 mm high-stretch polyester/elastodiene webbing with 15 mm center reflective stripe. Engineered with quick-release polymer front waist buckle and 4 slide adjusters fitting over any winter jacket or work uniform, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 1000,
    "orderIncrement": 25,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Green Elastic"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 1000,
        "unitPriceCents": 195
      },
      {
        "minQty": 3000,
        "unitPriceCents": 170
      },
      {
        "minQty": 10000,
        "unitPriceCents": 145
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf045-wx-rf045-40mm-elasticated-x-back-adjustable-reflective-s.webp",
        "alt": "VTGS WX-AP-RF045 (WX-RF045) hi-vis green elastic 40mm elasticated x-back adjustable reflective suspender belt studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF045.pdf"
  },
  {
    "sku": "WX-AP-RF048",
    "name": "VTGS WX-RF048 50mm Full-Prismatic PVC Cross-Body Velcro Reflective Sash Belt",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RF048) from breathable mesh backing laminated with 50 mm full-width microprismatic PVC reflector. Engineered with long-range headlight retroreflection and rapid hook-and-loop waist adjustment for night patrol and logistics yards, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2"
      },
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type R, Class 2"
      }
    ],
    "uom": "piece",
    "moq": 1000,
    "orderIncrement": 25,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Hi-Vis Lime Prismatic"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 1000,
        "unitPriceCents": 240
      },
      {
        "minQty": 3000,
        "unitPriceCents": 210
      },
      {
        "minQty": 10000,
        "unitPriceCents": 185
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-rf048-wx-rf048-50mm-full-prismatic-pvc-cross-body-velcro-refle.webp",
        "alt": "VTGS WX-AP-RF048 (WX-RF048) hi-vis lime prismatic 50mm full-prismatic pvc cross-body velcro reflective sash belt studio view",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF048.pdf"
  },
  {
    "sku": "WX-GL-LX-02",
    "name": "VTGS Crinkle-Latex Palm Coated Hi-Grip Mechanical Work Glove",
    "category": "hand_protection",
    "description": "10-gauge seamless red poly-cotton knit mechanical handling glove palm-dipped in vulcanized black crinkle natural rubber latex for high-traction wet and dry grip on scaffolding, masonry blocks, timber, and warehouse pallet rigging.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "21420:2020"
      },
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "3142X"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Abrasion 4"
      }
    ],
    "uom": "pair",
    "moq": 1200,
    "orderIncrement": 12,
    "sizes": [
      "8",
      "9",
      "10",
      "11"
    ],
    "colors": [
      "Red/Black"
    ],
    "leadTimeDays": 30,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 1200,
        "unitPriceCents": 145
      },
      {
        "minQty": 3600,
        "unitPriceCents": 128
      },
      {
        "minQty": 12000,
        "unitPriceCents": 112
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-gl-lx-02-crinkle-latex-palm-coated-grip-glove.webp",
        "alt": "VTGS WX-GL-LX-02 red seamless knit mechanical work glove with black crinkle-latex palm coating",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LX-02.pdf"
  },
  {
    "sku": "WX-GL-CH-03",
    "name": "VTGS Extended-Cuff Nitrile Chemical & Oil Gauntlet Glove",
    "category": "hand_protection",
    "description": "330 mm extended-gauntlet black acrylonitrile-butadiene / neoprene blend industrial chemical glove engineered for petrochemical degreasing, cutting-fluid sumps, plating baths, and hazardous waste handling with textured diamond-grip palm.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "374-1:2016+A1:2018",
        "rating": "Type A"
      },
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "4102X"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Puncture 3"
      }
    ],
    "uom": "pair",
    "moq": 1200,
    "orderIncrement": 12,
    "sizes": [
      "8",
      "9",
      "10",
      "11"
    ],
    "colors": [
      "Chemical Black"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 1200,
        "unitPriceCents": 240
      },
      {
        "minQty": 3600,
        "unitPriceCents": 215
      },
      {
        "minQty": 12000,
        "unitPriceCents": 192
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-gl-ch-03-extended-cuff-chemical-oil-gauntlet-glove.webp",
        "alt": "VTGS WX-GL-CH-03 black extended-cuff industrial chemical and oil-resistant gauntlet gloves",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-CH-03.pdf"
  },
  {
    "sku": "WX-HH-VN-02",
    "name": "VTGS Vented Crown-Airflow ABS/HDPE Construction Safety Helmet",
    "category": "head_protection",
    "description": "High-impact ABS/HDPE civil construction and scaffolding safety helmet engineered with dual upper-crown convective ventilation ports for hot-humid job sites, 6-point textile harness, wheel-ratchet adjuster (52–63 cm), rain trough rim, and 4-point Y-chinstrap anchors.",
    "standards": [
      {
        "body": "EN",
        "code": "397:2012+A1:2012",
        "rating": "-20 °C, MM"
      },
      {
        "body": "ANSI/ISEA",
        "code": "Z89.1-2014 (R2019)",
        "rating": "Type I, Class C"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 20,
    "sizes": [
      "52-63 cm"
    ],
    "colors": [
      "White",
      "Yellow"
    ],
    "leadTimeDays": 30,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 690
      },
      {
        "minQty": 1000,
        "unitPriceCents": 635
      },
      {
        "minQty": 5000,
        "unitPriceCents": 575
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-hh-vn-02-vented-crown-airflow-construction-safety-helmet.webp",
        "alt": "VTGS WX-HH-VN-02 white and yellow vented crown-airflow ABS/HDPE construction safety helmets",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-HH-VN-02.pdf"
  },
  {
    "sku": "WX-HH-FB-04",
    "name": "VTGS 360-Degree Full-Brim Dielectric HDPE Safety Hard Hat",
    "category": "head_protection",
    "description": "360-degree full-brim non-vented HDPE mining, open-pit quarry, and solar-utility hard hat providing all-around glare, UV, and rain run-off protection across neck and ears, paired with a 6-point shock-absorbing suspension and ratchet sizing.",
    "standards": [
      {
        "body": "EN",
        "code": "397:2012+A1:2012",
        "rating": "440 Vac"
      },
      {
        "body": "ANSI/ISEA",
        "code": "Z89.1-2014 (R2019)",
        "rating": "Type I, Class E"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 20,
    "sizes": [
      "52-63 cm"
    ],
    "colors": [
      "White",
      "Yellow"
    ],
    "leadTimeDays": 30,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 760
      },
      {
        "minQty": 1000,
        "unitPriceCents": 695
      },
      {
        "minQty": 5000,
        "unitPriceCents": 630
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-hh-fb-04-360-full-brim-dielectric-hdpe-hard-hat.webp",
        "alt": "VTGS WX-HH-FB-04 white 360-degree full-brim dielectric HDPE industrial safety hard hat",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-HH-FB-04.pdf"
  },
  {
    "sku": "WX-PL-WK-01",
    "name": "VTGS Breathable Pique Technical Industrial Work Polo Shirt",
    "category": "protective_clothing",
    "description": "210 gsm moisture-wicking CVC honeycomb piqué short-sleeve industrial work polo manufactured at VTGS for clean assembly lines, logistics supervisors, and tropical factory uniforms. Built with reinforced 3-button placket, anti-curl rib-knit collar, taped neck seam, and 100% conveyor needle-detection QC.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 500,
    "orderIncrement": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Clean White",
      "Navy",
      "Charcoal"
    ],
    "leadTimeDays": 25,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 500,
        "unitPriceCents": 680
      },
      {
        "minQty": 1500,
        "unitPriceCents": 610
      },
      {
        "minQty": 5000,
        "unitPriceCents": 545
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-pl-wk-01-white-pique-technical-industrial-work-polo.webp",
        "alt": "VTGS WX-PL-WK-01 white 210 gsm breathable CVC pique short-sleeve technical industrial work polo shirt",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-PL-WK-01.pdf"
  },
  {
    "sku": "WX-AP-TV01",
    "name": "VTGS Multi-Pocket Heavy-Duty Technician & Rigging Tool Vest",
    "category": "protective_clothing",
    "description": "600D ballistic Oxford and breathable inner-mesh heavy-duty electrician, carpenter, and M&E rigging tool vest in black/crimson with fluorescent yellow/silver 50 mm reflective chest and shoulder bands, transparent ID badge holder, reinforced tool holsters, and heavy front zipper.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN",
        "code": "17353:2020",
        "rating": "Type B3"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type O, Class 1"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 10,
    "sizes": [
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colors": [
      "Black/Red/Hi-Vis Yellow"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1290
      },
      {
        "minQty": 900,
        "unitPriceCents": 1170
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1050
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-ap-tv01-heavy-duty-multi-pocket-technician-tool-vest.webp",
        "alt": "VTGS WX-AP-TV01 black and red 600D Oxford multi-pocket M&E rigging tool vest with high-visibility yellow reflective trim",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-TV01.pdf"
  },
  {
    "sku": "WX-FA-HN-01",
    "name": "VTGS Full-Body 5-Point Fall-Arrest Dorsal D-Ring Safety Harness",
    "category": "protective_clothing",
    "description": "45 mm high-tenacity polyester webbing 5-point full-body fall-arrest and work-positioning harness engineered for tower erection, scaffolding, and elevated M&E maintenance. Equipped with forged alloy-steel dorsal D-ring, chest sternal strap, padded waist positioning belt, and quick-connect pass-through chest and leg buckles.",
    "standards": [
      {
        "body": "EN",
        "code": "361:2002",
        "rating": "Full-Body Fall Arrest"
      },
      {
        "body": "EN",
        "code": "358:2018",
        "rating": "Work Positioning"
      },
      {
        "body": "ANSI/ISEA",
        "code": "Z359.11-2021"
      }
    ],
    "uom": "piece",
    "moq": 200,
    "orderIncrement": 10,
    "sizes": [
      "Universal M-2XL"
    ],
    "colors": [
      "Hi-Vis Yellow/Black"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 200,
        "unitPriceCents": 2490
      },
      {
        "minQty": 500,
        "unitPriceCents": 2290
      },
      {
        "minQty": 1500,
        "unitPriceCents": 2090
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-fa-hn-01-full-body-5-point-fall-arrest-harness-front.webp",
        "alt": "VTGS WX-FA-HN-01 yellow and black 45 mm high-tenacity polyester 5-point full-body fall-arrest safety harness on torso display",
        "width": 1200,
        "height": 900
      },
      {
        "url": "/images/products/wx-fa-hn-01-full-body-5-point-fall-arrest-harness-angle.webp",
        "alt": "VTGS WX-FA-HN-01 full-body fall-arrest harness showing forged steel chest buckles and waist positioning belt",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-FA-HN-01.pdf"
  },
  {
    "sku": "WX-TH-MA3",
    "name": "VTGS TH-Y-MA3 230 gsm Healthcare & Cleanroom Twill Scrub Set",
    "category": "protective_clothing",
    "description": "Two-piece V-neck clinical, cleanroom, and pharmaceutical technician scrub uniform cut from TH-Y-MA3 230 gsm 21×21 3/1 T65/C35 breathable medical twill. Engineered for 60 °C hospital laundry durability, low pilling, colourfastness across 6 ward colourways, and 100% conveyor needle-detection QC.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 10,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL"
    ],
    "colors": [
      "Surgical Teal",
      "Dusty Rose",
      "Periwinkle Blue",
      "Slate Blue",
      "Mint Green"
    ],
    "leadTimeDays": 30,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 1420
      },
      {
        "minQty": 1000,
        "unitPriceCents": 1290
      },
      {
        "minQty": 3000,
        "unitPriceCents": 1170
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-th-ma3-th-y-ma3-230gsm-medical-twill-scrub-set.webp",
        "alt": "VTGS WX-TH-MA3 230 gsm TH-Y-MA3 medical twill two-piece clinical and pharmaceutical scrub uniform collection",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-TH-MA3.pdf"
  },
  {
    "sku": "WX-TH-FR1",
    "name": "VTGS TH-Y-FR1 270 gsm Antistatic Flame-Resistant Turnout Suit",
    "category": "protective_clothing",
    "description": "Two-piece heavy industrial plant-emergency and refinery turnaround protective jacket-and-trouser suit fabricated from TH-Y-FR1 270 gsm 98% cotton / 2% conductive antistatic 3/1 twill. Sewn with aramid thread, high throat storm collar, and 50 mm yellow-silver FR retroreflective trim across torso, cuffs, and legs.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "11612:2015",
        "rating": "A1 B1 C1"
      },
      {
        "body": "EN",
        "code": "1149-5:2018",
        "rating": "Antistatic C98/ESD2"
      },
      {
        "body": "NFPA",
        "code": "2112:2018"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Midnight Navy",
      "Signal Orange",
      "Royal Blue"
    ],
    "leadTimeDays": 45,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 4350
      },
      {
        "minQty": 600,
        "unitPriceCents": 4080
      },
      {
        "minQty": 1200,
        "unitPriceCents": 3820
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-th-fr1-th-y-fr1-270gsm-antistatic-fr-turnout-suit.webp",
        "alt": "VTGS WX-TH-FR1 270 gsm C98/ESD2 antistatic flame-resistant two-piece industrial turnout jacket and trouser suit",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-TH-FR1.pdf"
  },
  {
    "sku": "WX-TH-FR2",
    "name": "VTGS TH-Y-FR2 400 gsm Heavy Cotton Foundry & Thermal FR Suit",
    "category": "protective_clothing",
    "description": "Ultra-heavyweight 400 gsm 100% cotton 7×7 coarse 3/1 twill (TH-Y-FR2) two-piece furnace, smelter, heavy welding, and industrial fire-response suit offering elevated radiant/convective thermal insulation, molten-spatter shedding, and wide yellow-silver FR reflective bands.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "11612:2015",
        "rating": "A1+A2 B1 C1 E2 F1"
      },
      {
        "body": "EN ISO",
        "code": "11611:2015",
        "rating": "Class 2 A1+A2"
      },
      {
        "body": "NFPA",
        "code": "2112:2018"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Crimson Brick/Hi-Vis Trim",
      "Dark Navy",
      "Royal Blue"
    ],
    "leadTimeDays": 50,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 4680
      },
      {
        "minQty": 600,
        "unitPriceCents": 4390
      },
      {
        "minQty": 1200,
        "unitPriceCents": 4120
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-th-fr2-th-y-fr2-400gsm-heavy-foundry-fr-suit.webp",
        "alt": "VTGS WX-TH-FR2 400 gsm 100% cotton heavy twill thermal and foundry flame-resistant two-piece protective suit",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-TH-FR2.pdf"
  },
  {
    "sku": "WX-TH-T768",
    "name": "VTGS TH-R-T768 248 gsm Stretch Spandex V-Chevron Hi-Vis Coverall",
    "category": "protective_clothing",
    "description": "248 gsm T80/C18/SP2 comfort-stretch spandex industrial coverall (TH-R-T768) featuring dark espresso-brown oil-hiding twill, high-visibility chevron chest reflective yoke, twin 50 mm arm and lower-leg reflective rings, concealed zip storm placket, and bar-tacked stress points.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN",
        "code": "17353:2020",
        "rating": "Type B3"
      },
      {
        "body": "ANSI/ISEA",
        "code": "107-2020",
        "rating": "Type O, Class 1"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Espresso Brown/Yellow Trim",
      "Charcoal/Yellow Trim"
    ],
    "leadTimeDays": 35,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2320
      },
      {
        "minQty": 600,
        "unitPriceCents": 2150
      },
      {
        "minQty": 1500,
        "unitPriceCents": 1980
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-th-t768-th-r-t768-stretch-v-chevron-reflective-coverall.webp",
        "alt": "VTGS WX-TH-T768 248 gsm stretch spandex dark brown industrial coverall with chevron chest and limb reflective tape",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-TH-T768.pdf"
  },
  {
    "sku": "WX-TH-NZ107",
    "name": "VTGS TH-Y-NZ107 11.5 oz Heavy Indigo Welding Denim Work Suit",
    "category": "protective_clothing",
    "description": "Heavy-duty 11.5 oz (390 gsm) 100% cotton 10×7 3/1 indigo workwear denim (TH-Y-NZ107-359) two-piece shipyard, structural grinding, and mechanical fabrication jacket-and-trouser set. Engineered with concealed metal closures, reinforced tool pockets, fan-port compatibility, and triple-stitched felled seams.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "13688:2013+A1:2021"
      },
      {
        "body": "EN ISO",
        "code": "11611:2015",
        "rating": "Class 1 A1 (Heavy Cotton)"
      },
      {
        "body": "ASTM",
        "code": "D5034",
        "rating": "High Tensile Denim"
      }
    ],
    "uom": "piece",
    "moq": 300,
    "orderIncrement": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL",
      "3XL",
      "4XL"
    ],
    "colors": [
      "Dark Raw Indigo",
      "Rinsed Industrial Indigo"
    ],
    "leadTimeDays": 40,
    "currency": "USD",
    "priceVisibility": "public_list",
    "priceTiers": [
      {
        "minQty": 300,
        "unitPriceCents": 2480
      },
      {
        "minQty": 600,
        "unitPriceCents": 2310
      },
      {
        "minQty": 1500,
        "unitPriceCents": 2140
      }
    ],
    "images": [
      {
        "url": "/images/products/wx-th-nz107-th-y-nz107-11-5oz-heavy-welding-denim-suit.webp",
        "alt": "VTGS WX-TH-NZ107 11.5 oz 100% cotton heavy indigo industrial denim work jacket and trouser suit front and rear views",
        "width": 1200,
        "height": 900
      }
    ],
    "datasheetUrl": "/datasheets/WX-TH-NZ107.pdf"
  }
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
    if (!img.url.startsWith(`/images/products/${p.sku.toLowerCase()}-`) || !img.url.endsWith(".webp")) {
      issues.push(`${p.sku}: image ${img.url} must match /images/products/${p.sku.toLowerCase()}-*.webp`);
    }
    if (img.alt.trim().length < 15) {
      issues.push(`${p.sku}: image ${img.url} needs descriptive alt text`);
    }
  }
  return issues;
}
