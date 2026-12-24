/**
 * Public B2B PPE & Industrial Workwear Export Catalogue — VINATEX VN CO., LTD. (VTGS) · WORKX®.
 *
 * Quotations are priced offline by the VTGS B2B export desk upon RFQ submission;
 * no product prices are stored or displayed on the public website.
 * Standard export MOQ across all 140 studio-certified catalogue items is 300 pcs per SKU.
 */

export type PpeCategory =
  | "protective_clothing"
  | "rainwear"
  | "safety_vests"
  | "hand_protection"
  | "safety_footwear"
  | "head_protection";

export type UnitOfMeasure = "pcs";

export type StandardBody = "EN ISO" | "EN" | "ANSI/ISEA" | "ASTM" | "NFPA";

export interface StandardRef {
  readonly body: StandardBody;
  /** Standard number and edition, e.g. "20345:2022". */
  readonly code: string;
  /** Marking or performance level, e.g. "S3S SR FO". */
  readonly rating?: string;
}

export interface ProductImage {
  /** Served from /public/images/products as uniform 1000x1000 studio WebP with SKU-matched SEO filename. */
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
  /** Minimum order quantity per SKU (300 pcs): all sizes and colours of the SKU in one RFQ added together. */
  readonly moq: number;
  /** Every line quantity must be a multiple of this (pack or carton size). */
  readonly orderIncrement: number;
  readonly sizes: readonly string[];
  readonly colors: readonly string[];
  readonly leadTimeDays: number;
  readonly priceVisibility: "on_request";
  /** Uniform 1000x1000 studio product photographs in WebP format. */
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-sb-s3-01-s3s-composite-toe-safety-boot.webp",
        "alt": "VTGS WX-SB-S3-01 (ZM212) black water-repellent embossed full-grain leather mid-cut ankle collar industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-SB-S3-01.pdf"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-cv-fr-01-w-f08-280-gsm-inherent-flame-resistant-coverall.webp",
        "alt": "VTGS WX-CV-FR-01 (W-F08) navy 280 gsm inherent flame-resistant coverall studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-CV-FR-01.pdf"
  },
  {
    "sku": "WX-GL-LG025",
    "name": "VTGS LG025 13G Red Nylon Black Nitrile-Palm Precision Mechanic & Automotive Glove",
    "category": "hand_protection",
    "description": "Ultralight 13-gauge seamless red nylon liner dipped with oil-resistant black nitrile palm coating (Model LG025), delivering bare-hand tactile sensitivity for automotive M&E assembly, CNC machining, and oily fastener work. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "4121X"
      },
      {
        "body": "EN ISO",
        "code": "21420:2020"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Abrasion 4"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 12,
    "sizes": [
      "7 (S)",
      "8 (M)",
      "9 (L)",
      "10 (XL)",
      "11 (2XL)"
    ],
    "colors": [
      "Red/Black Nitrile"
    ],
    "leadTimeDays": 25,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg025-lg025-13g-red-nylon-black-nitrile-palm-precision-mechani.webp",
        "alt": "VTGS WX-GL-LG025 (LG025) red/black nitrile 13g red nylon black nitrile-palm precision mechanic & automotive glove studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG025.pdf"
  },
  {
    "sku": "WX-AP-RC401",
    "name": "VTGS WX-RC401 Ultralight Stretch-PU/Polyester Seam-Taped Technical Rain Suit",
    "category": "rainwear",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rc401-wx-rc401-ultralight-stretch-pu-polyester-seam-taped-tech.webp",
        "alt": "VTGS WX-AP-RC401 (WX-RC401) technical black ultralight stretch-pu/polyester seam-taped technical rain suit studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC401.pdf"
  },
  {
    "sku": "WX-AP-WC30",
    "name": "VTGS W-C30 Two-Tone Hi-Vis Orange & Navy Contrast Mining Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-C30) from 250 gsm poly-cotton two-tone contrast twill. Engineered with high-visibility orange upper torso paired with soil-resistant navy trousers and collar, 50 mm reflective chest/arm/leg bands, and thigh cargo pocket, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2/3"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wc30-w-c30-two-tone-hi-vis-orange-navy-contrast-mining-covera.webp",
        "alt": "VTGS WX-AP-WC30 (W-C30) hi-vis orange/navy two-tone hi-vis orange & navy contrast mining coverall studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WC30.pdf"
  },
  {
    "sku": "WX-HH-SH109",
    "name": "VTGS SH109 High-Crown Heavy-Impact V-Rib ABS/HDPE Construction Hard Hat",
    "category": "head_protection",
    "description": "Reinforced V-ribbed crown ABS/HDPE construction safety helmet (Model SH109) equipped with 4-point woven suspension, replaceable brow sweatband, and lateral earmuff/visor attachment slots. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with custom pad-printed corporate logo options.",
    "standards": [
      {
        "body": "EN",
        "code": "397:2012+A1:2012"
      },
      {
        "body": "ANSI/ISEA",
        "code": "Z89.1-2014 (R2019)",
        "rating": "Type I, Class G"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 20,
    "sizes": [
      "Adjustable (52–62 cm)"
    ],
    "colors": [
      "Yellow",
      "White",
      "Royal Blue",
      "Red",
      "Orange"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-hh-sh109-sh109-high-crown-heavy-impact-v-rib-abs-hdpe-constructio.webp",
        "alt": "VTGS WX-HH-SH109 (SH109) high-crown heavy-impact v-rib abs/hdpe construction hard hat studio profile",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-HH-SH109.pdf"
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm732-zm732-10kv-sand-nubuck-dielectric-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM732 (ZM732) sand nubuck/black premium sand nubuck leather reinforced with high-tenacity Oxford panels and rubber toe bumper industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM732.pdf"
  },
  {
    "sku": "WX-GL-LG028",
    "name": "VTGS LG028 13G HPPE Cut-Resistant Grey PU-Coated Stamping & Sheet-Metal Glove",
    "category": "hand_protection",
    "description": "High-performance polyethylene (HPPE) 13-gauge cut-resistant seamless liner paired with abrasion-resistant grey polyurethane palm coating (Model LG028) for metal stamping, HVAC duct fabrication, glass cutting, and sharp-part assembly. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "4X43C"
      },
      {
        "body": "EN ISO",
        "code": "21420:2020"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Cut A3/A4"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 12,
    "sizes": [
      "7 (S)",
      "8 (M)",
      "9 (L)",
      "10 (XL)",
      "11 (2XL)"
    ],
    "colors": [
      "Heather Grey"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg028-lg028-13g-hppe-cut-resistant-grey-pu-coated-stamping-she.webp",
        "alt": "VTGS WX-GL-LG028 (LG028) heather grey 13g hppe cut-resistant grey pu-coated stamping & sheet-metal glove studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG028.pdf"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-p03-wx-p03-300d-pu-seam-sealed-hi-vis-yellow-insulated-bombe.webp",
        "alt": "VTGS WX-AP-P03 (WX-P03) hi-vis yellow/black 300d pu seam-sealed hi-vis yellow insulated bomber jacket studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-P03.pdf"
  },
  {
    "sku": "WX-AP-RC401R",
    "name": "VTGS WX-RC401R Hi-Vis Lime Stretch-PU Twin-Reflective Airport & Highway Rain Suit",
    "category": "rainwear",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RC401R) from fluorescent lime PU-coated polyester stretch knit with dual parallel reflective bands. Engineered with twin 50 mm reflective stripes across chest, back, sleeves, and legs, concealable collar hood, and PU-taped seams for extended wet shifts (20 sets/carton), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1 Waterproof"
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rc401r-wx-rc401r-hi-vis-lime-stretch-pu-twin-reflective-airport.webp",
        "alt": "VTGS WX-AP-RC401R (WX-RC401R) hi-vis lime green hi-vis lime stretch-pu twin-reflective airport & highway rain suit studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC401R.pdf"
  },
  {
    "sku": "WX-AP-RF017",
    "name": "VTGS WX-RF017 Mesh-Shoulder Chequered-Tape HSE Incident-Commander Safety Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf017-wx-rf017-mesh-shoulder-chequered-tape-hse-incident-comma.webp",
        "alt": "VTGS WX-AP-RF017 (WX-RF017) hi-vis lime/navy check mesh-shoulder chequered-tape hse incident-commander safety vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF017.pdf"
  },
  {
    "sku": "WX-GL-LG012",
    "name": "VTGS LG012 Crimson Black-Palm Reinforced Foundry & Heavy Welding Gauntlet",
    "category": "hand_protection",
    "description": "Premium heavy foundry and stick/MIG welding gauntlet (Model LG012) built from thick crimson split cowhide with contrast black leather palm/thumb reinforcement patch, heat-insulating cotton liner, and full welt-protected seams. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "4244X"
      },
      {
        "body": "EN",
        "code": "407:2020",
        "rating": "423X4X"
      },
      {
        "body": "EN",
        "code": "12477:2001+A1:2005",
        "rating": "Type A"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Heat 4"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 12,
    "sizes": [
      "10 (XL)",
      "11 (2XL)"
    ],
    "colors": [
      "Crimson Red/Black Palm"
    ],
    "leadTimeDays": 35,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg012-lg012-crimson-black-palm-reinforced-foundry-heavy-weldin.webp",
        "alt": "VTGS WX-GL-LG012 (LG012) crimson red/black palm crimson black-palm reinforced foundry & heavy welding gauntlet studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG012.pdf"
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zmxf2002-zmxf2002-high-cut-full-grain-rigging-boot.webp",
        "alt": "VTGS WX-FW-ZMXF2002 (ZMXF2002) black/orange lace 8-inch high-cut full-grain cowhide leather with ballistic Oxford shaft and speed hooks industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZMXF2002.pdf"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wb11-w-b11-four-pocket-brass-snap-work-jacket-cargo-trouser-s.webp",
        "alt": "VTGS WX-AP-WB11 (W-B11) industrial blue four-pocket brass-snap work jacket & cargo trouser set studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WB11.pdf"
  },
  {
    "sku": "WX-HH-SH105",
    "name": "VTGS SH105 Vented Full-Brim Sun- & Splash-Shield HDPE/ABS Safety Helmet",
    "category": "head_protection",
    "description": "360-degree full-brim HDPE/ABS industrial safety helmet (Model SH105) featuring top crown airflow vents and 4-point shock-absorbing suspension—shielding outdoor civil, mining, and port crews from solar glare and overhead rain drip. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with custom pad-printed corporate logo options.",
    "standards": [
      {
        "body": "EN",
        "code": "397:2012+A1:2012"
      },
      {
        "body": "ANSI/ISEA",
        "code": "Z89.1-2014 (R2019)",
        "rating": "Type I, Class C"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 20,
    "sizes": [
      "Adjustable (52–62 cm)"
    ],
    "colors": [
      "White",
      "Yellow",
      "Royal Blue",
      "Red",
      "Green"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-hh-sh105-sh105-vented-full-brim-sun-splash-shield-hdpe-abs-safety.webp",
        "alt": "VTGS WX-HH-SH105 (SH105) vented full-brim sun- & splash-shield hdpe/abs safety helmet studio profile",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-HH-SH105.pdf"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-t13-wx-t13-600d-oxford-knee-european-ergonomic-grey-black-bi.webp",
        "alt": "VTGS WX-AP-T13 (WX-T13) slate grey/black/orange 600d oxford-knee european ergonomic grey/black bib overall studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-T13.pdf"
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm005-zm005-embossed-leather-low-cut-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM005 (ZM005) black embossed textured full-grain cowhide leather industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm022-zm022-carbon-stripe-steel-toe-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM022 (ZM022) black/silver embossed grain leather with lateral carbon-weave accent industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm080-zm080-suede-mesh-esd-safety-sneaker.webp",
        "alt": "VTGS WX-FW-ZM080 (ZM080) grey/navy abrasion-resistant split suede leather with ventilated technical mesh panels industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm082-zm082-grey-suede-industrial-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM082 (ZM082) slate grey/black heavy-duty industrial split suede leather with reinforced heel counter industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm211-zm211-ventilated-hook-loop-lug-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM211 (ZM211) black/amber embossed split leather with side airflow vents and quick-release hook-and-loop strap industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm235-zm235-sand-leather-desma-outsole-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM235 (ZM235) sand/yellow sand-tan embossed split cowhide leather with contrast yellow collar industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm672-zm672-sport-trimmed-leather-esd-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM672 (ZM672) black/blue embossed leather with blue sport-collar trim and scuff-resistant toe industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm707-zm707-slip-on-mesh-esd-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM707 (ZM707) black lightweight laceless slip-on technical mesh for electronics and clean assembly industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm712-zm712-suede-oxford-desma-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM712 (ZM712) taupe brown split suede leather combined with tear-resistant Oxford textile quarters industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm761-zm761-6kv-dielectric-flyknit-safety-sneaker.webp",
        "alt": "VTGS WX-FW-ZM761 (ZM761) light grey/white seamless high-airflow 3D Flyknit upper engineered for hot-climate M&E facilities industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm786-zm786-10kv-dielectric-grain-leather-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM786 (ZM786) black/red black embossed grain leather with high-contrast red aramid-style stitching industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm791-zm791-10kv-suede-mesh-dielectric-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM791 (ZM791) black/red mesh black split suede leather with breathable mesh quarters for substation technicians industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm815-zm815-sport-microfiber-esd-safety-sneaker.webp",
        "alt": "VTGS WX-FW-ZM815 (ZM815) black/amber high-flex synthetic microfiber paired with breathable mesh for semiconductor & FDI lines industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm226-zm226-olive-suede-mid-cut-safety-boot.webp",
        "alt": "VTGS WX-FW-ZM226 (ZM226) olive green/black olive-green split suede mid-cut upper with moulded TPU toe bumper industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm227y-zm227y-scuff-cap-microfiber-athletic-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM227Y (ZM227Y) charcoal/red tear-resistant grey/red microfiber with reinforced anti-scuff toe cap industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm228-zm228-olive-suede-scuff-bumper-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM228 (ZM228) olive green/black olive split suede leather with over-cap rubberized toe bumper industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm300-zm300-charcoal-suede-oxford-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM300 (ZM300) charcoal grey charcoal split suede combined with breathable Oxford side inserts industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm312-zm312-nubuck-orange-rebound-rubber-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM312 (ZM312) black/orange black split cowhide nubuck with high-visibility orange collar and outsole accents industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm326-zm326-nubuck-green-stitch-desma-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM326 (ZM326) black/green split cowhide nubuck leather with green contrast reinforcement stitching industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm337-zm337-sport-nubuck-oxford-esd-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM337 (ZM337) black/crimson athletic nubuck leather and Oxford textile upper with lateral support webbing industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm709-zm709-dual-strap-velcro-logistics-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM709 (ZM709) charcoal/black abrasion-guarded toe leather with dual hook-and-loop fast-entry straps industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm722-zm722-heavy-duty-charcoal-nubuck-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM722 (ZM722) charcoal/grey thick split cowhide nubuck leather engineered for heavy mechanical workshops industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm749-zm749-wheat-nubuck-mid-cut-construction-boot.webp",
        "alt": "VTGS WX-FW-ZM749 (ZM749) wheat tan/black wheat-tan nubuck leather with padded Oxford ankle collar and rubber toe cap industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm806-zm806-diamond-leather-microfiber-safety-sneaker.webp",
        "alt": "VTGS WX-FW-ZM806 (ZM806) black/white diamond-textured leather and microfiber athletic upper with white contrast wave industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-FW-ZM806.pdf"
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm373-zm373-six-inch-black-nubuck-rigger-boot.webp",
        "alt": "VTGS WX-FW-ZM373 (ZM373) black 6-inch ankle-stabilizing black cowhide nubuck leather with white contrast stitching industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm377-zm377-ultralight-microfiber-esd-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM377 (ZM377) black smooth wipe-clean black microfiber engineered for clean manufacturing & female/compact lasts industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm792-zm792-mid-cut-embossed-leather-foundry-boot.webp",
        "alt": "VTGS WX-FW-ZM792 (ZM792) black/red mid-cut embossed full-grain leather with padded collar and red reinforcement stitching industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm733-zm733-athletic-black-suede-eva-rubber-shoe.webp",
        "alt": "VTGS WX-FW-ZM733 (ZM733) black/white lightweight sport split suede leather with white midsole contrast industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm1880-zm1880-wide-vent-nubuck-mesh-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM1880 (ZM1880) charcoal/yellow accent charcoal nubuck leather with oversized forefoot and quarter ventilation mesh windows industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm377ex-zm377ex-executive-top-grain-cowhide-safety-shoe.webp",
        "alt": "VTGS WX-FW-ZM377EX (ZM377EX) executive black smooth top-grain cowhide leather tailored for chief engineers and HSE directors industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm8022-zm8022-executive-perforated-cowhide-derby-shoe.webp",
        "alt": "VTGS WX-FW-ZM8022 (ZM8022) dress black perforated breathable top-grain cowhide Derby dress upper with concealed 200 J toe cap industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm8023-zm8023-executive-slip-on-cowhide-loafer-shoe.webp",
        "alt": "VTGS WX-FW-ZM8023 (ZM8023) dress black laceless top-grain cowhide executive loafer with elastic twin gore and concealed toe cap industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-fw-zm8027-zm8027-executive-classic-cowhide-derby-shoe.webp",
        "alt": "VTGS WX-FW-ZM8027 (ZM8027) gloss black classic plain-toe top-grain cowhide Derby upper transitioning seamlessly from boardroom to shop floor industrial safety footwear studio profile",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wc01-w-c01-250-gsm-belted-action-back-industrial-mechanics-co.webp",
        "alt": "VTGS WX-AP-WC01 (W-C01) olive grey 250 gsm belted action-back industrial mechanics coverall studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wc02-w-c02-multi-pocket-cargo-thigh-flap-industrial-coverall.webp",
        "alt": "VTGS WX-AP-WC02 (W-C02) charcoal navy multi-pocket cargo thigh-flap industrial coverall studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wc15-w-c15-horizontal-zip-chest-maintenance-shipyard-coverall.webp",
        "alt": "VTGS WX-AP-WC15 (W-C15) royal blue horizontal zip-chest maintenance & shipyard coverall studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wc05-w-c05-heavy-duty-khaki-engineering-plant-maintenance-cov.webp",
        "alt": "VTGS WX-AP-WC05 (W-C05) earth khaki heavy-duty khaki engineering & plant maintenance coverall studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wc03-w-c03-metal-zip-chest-pocket-shipbuilding-rigging-covera.webp",
        "alt": "VTGS WX-AP-WC03 (W-C03) cobalt blue metal-zip chest pocket shipbuilding & rigging coverall studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wc65-w-c65-deep-navy-oil-concealing-marine-engine-room-covera.webp",
        "alt": "VTGS WX-AP-WC65 (W-C65) dark navy deep-navy oil-concealing marine & engine-room coverall studio view",
        "width": 1000,
        "height": 1000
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
        "code": "20471:2013+A1:2016",
        "rating": "Class 2/3"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wc48-w-c48-twin-band-50mm-reflective-night-shift-marine-cover.webp",
        "alt": "VTGS WX-AP-WC48 (W-C48) royal blue hi-vis twin-band 50mm reflective night-shift marine coverall studio view",
        "width": 1000,
        "height": 1000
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
        "code": "20471:2013+A1:2016",
        "rating": "Class 2/3"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wc52-w-c52-crimson-rigging-coverall-with-shoulder-limb-reflec.webp",
        "alt": "VTGS WX-AP-WC52 (W-C52) signal red crimson rigging coverall with shoulder & limb reflective trim studio view",
        "width": 1000,
        "height": 1000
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
        "code": "20471:2013+A1:2016",
        "rating": "Class 2/3"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wc66-w-c66-offshore-orange-50mm-reflective-oilfield-utility-c.webp",
        "alt": "VTGS WX-AP-WC66 (W-C66) offshore orange offshore orange 50mm reflective oilfield & utility coverall studio view",
        "width": 1000,
        "height": 1000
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
        "code": "20471:2013+A1:2016",
        "rating": "Class 2/3"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wc23-w-c23-belted-dual-tone-yellow-silver-reflective-mining-c.webp",
        "alt": "VTGS WX-AP-WC23 (W-C23) red/yellow-silver trim belted dual-tone yellow/silver reflective mining coverall studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WC23.pdf"
  },
  {
    "sku": "WX-AP-WC55",
    "name": "VTGS W-C55 Belted Royal-Blue Yellow/Silver Reflective Terminal Coverall",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-C55) from 250 gsm 100% cotton or T/C 65/35 3/1 twill. Engineered with 50 mm yellow-silver reflective bands across waist, sleeves, and ankles, integrated front metal-buckle belt, left-arm pen pocket, and reinforced seat, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2/3"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wc55-w-c55-belted-royal-blue-yellow-silver-reflective-termina.webp",
        "alt": "VTGS WX-AP-WC55 (W-C55) royal blue/yellow-silver belted royal-blue yellow/silver reflective terminal coverall studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wb09-w-b09-two-piece-fdi-factory-technician-jacket-elastic-wa.webp",
        "alt": "VTGS WX-AP-WB09 (W-B09) steel blue two-piece fdi factory technician jacket & elastic-waist trouser set studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wb10-w-b10-two-piece-supervisor-hidden-button-blouson-tailore.webp",
        "alt": "VTGS WX-AP-WB10 (W-B10) slate blue two-piece supervisor hidden-button blouson & tailored trouser set studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-WB10.pdf"
  },
  {
    "sku": "WX-AP-WB12",
    "name": "VTGS W-B12 Two-Piece Hi-Vis Orange 50mm Reflective Power-Utility Suit",
    "category": "protective_clothing",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style W-B12) from 245 gsm cotton / poly-cotton orange twill with 50 mm reflective tape. Engineered with concealed-zip jacket with chest, shoulder, and arm reflective bands plus matching twin-band reflective utility trousers for electrical grid and telecom crews, CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "20471:2013+A1:2016",
        "rating": "Class 2/3"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wb12-w-b12-two-piece-hi-vis-orange-50mm-reflective-power-util.webp",
        "alt": "VTGS WX-AP-WB12 (W-B12) hi-vis orange two-piece hi-vis orange 50mm reflective power-utility suit studio view",
        "width": 1000,
        "height": 1000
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
        "code": "20471:2013+A1:2016",
        "rating": "Class 2/3"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wb13-w-b13-two-piece-dark-navy-yellow-silver-reflective-engin.webp",
        "alt": "VTGS WX-AP-WB13 (W-B13) dark navy/yellow-silver two-piece dark navy yellow/silver reflective engineering suit studio view",
        "width": 1000,
        "height": 1000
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
        "code": "20471:2013+A1:2016",
        "rating": "Class 2/3"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wb18-w-b18-two-piece-deep-navy-silver-reflective-heavy-mainte.webp",
        "alt": "VTGS WX-AP-WB18 (W-B18) deep navy two-piece deep-navy silver-reflective heavy maintenance suit studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wf01-w-f01-88-12-cotton-nylon-twin-band-fr-coverall-with-velc.webp",
        "alt": "VTGS WX-AP-WF01 (W-F01) dark navy 88/12 cotton-nylon twin-band fr coverall with velcro cuffs studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-wf07-w-f07-88-12-flame-resistant-royal-blue-petrochemical-cov.webp",
        "alt": "VTGS WX-AP-WF07 (W-F07) royal blue 88/12 flame-resistant royal-blue petrochemical coverall studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-f12-wx-f12-offshore-orange-88-12-arc-flash-flash-fire-fr-cov.webp",
        "alt": "VTGS WX-AP-F12 (WX-F12) offshore orange offshore orange 88/12 arc-flash & flash-fire fr coverall studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-s18-wx-s18-cat-2-12-cal-cm-88-12-arc-flash-utility-fr-work-s.webp",
        "alt": "VTGS WX-AP-S18 (WX-S18) slate navy cat-2 12 cal/cm² 88/12 arc-flash utility fr work shirt studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-t39-wx-t39-cat-2-12-cal-cm-88-12-arc-flash-utility-fr-work-t.webp",
        "alt": "VTGS WX-AP-T39 (WX-T39) dark navy cat-2 12 cal/cm² 88/12 arc-flash utility fr work trousers studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-f13-wx-f13-inherent-meta-aramid-high-heat-petrochemical-cove.webp",
        "alt": "VTGS WX-AP-F13 (WX-F13)  charcoal grey inherent meta-aramid high-heat petrochemical coverall studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-f15-wx-f15-inherent-meta-aramid-50mm-fr-reflective-offshore.webp",
        "alt": "VTGS WX-AP-F15 (WX-F15) royal blue inherent meta-aramid 50mm fr-reflective offshore coverall studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-F15.pdf"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-j06-wx-j06-concealed-placket-technical-assembly-material-lab.webp",
        "alt": "VTGS WX-AP-J06 (WX-J06) technical blue concealed-placket technical assembly & material-lab shop coat studio view",
        "width": 1000,
        "height": 1000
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
        "code": "20471:2013+A1:2016",
        "rating": "Class 2/3"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-j07-wx-j07-260-gsm-heavy-twill-work-blouson-with-reflective.webp",
        "alt": "VTGS WX-AP-J07 (WX-J07) brick orange 260 gsm heavy twill work blouson with reflective arm bands studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-J07.pdf"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-ch02-wx-ch02-colorfast-black-double-breasted-executive-cateri.webp",
        "alt": "VTGS WX-AP-CH02 (WX-CH02) jet black colorfast black double-breasted executive catering chef coat studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-s03-wx-s03-two-tone-hi-vis-orange-navy-mining-site-long-slee.webp",
        "alt": "VTGS WX-AP-S03 (WX-S03) hi-vis orange/navy two-tone hi-vis orange & navy mining site long-sleeve shirt studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-s04-wx-s04-two-tone-hi-vis-yellow-navy-civil-site-engineer-s.webp",
        "alt": "VTGS WX-AP-S04 (WX-S04) hi-vis yellow/navy two-tone hi-vis yellow & navy civil-site engineer shirt studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-s02-wx-s02-yarn-dyed-blue-plaid-field-service-logistics-work.webp",
        "alt": "VTGS WX-AP-S02 (WX-S02) blue yarn-dyed plaid yarn-dyed blue plaid field-service & logistics work shirt studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-s09-wx-s09-short-sleeve-epaulette-site-commander-supervisor.webp",
        "alt": "VTGS WX-AP-S09 (WX-S09) sand khaki short-sleeve epaulette site-commander & supervisor khaki shirt studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-s05-wx-s05-170-gsm-birdseye-mesh-short-sleeve-tri-tone-hi-vi.webp",
        "alt": "VTGS WX-AP-S05 (WX-S05) hi-vis yellow/grey/red 170 gsm birdseye-mesh short-sleeve tri-tone hi-vis crew tee studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-s06-wx-s06-long-sleeve-hi-vis-orange-birdseye-sun-shield-ref.webp",
        "alt": "VTGS WX-AP-S06 (WX-S06) hi-vis orange long-sleeve hi-vis orange birdseye sun-shield reflective tee studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-t11-wx-t11-270-gsm-heavy-twill-multi-pocket-mechanics-bib-ov.webp",
        "alt": "VTGS WX-AP-T11 (WX-T11) olive charcoal 270 gsm heavy twill multi-pocket mechanics bib overall studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-t12-wx-t12-knee-reinforced-orange-piped-technician-bib-overa.webp",
        "alt": "VTGS WX-AP-T12 (WX-T12) charcoal/orange piping knee-reinforced orange-piped technician bib overall studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-T12.pdf"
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-t14-wx-t14-hi-vis-fluorescent-yellow-black-knee-reflective-b.webp",
        "alt": "VTGS WX-AP-T14 (WX-T14) hi-vis yellow/black hi-vis fluorescent yellow & black-knee reflective bib overall studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-p04-wx-p04-300d-pu-waterproof-hi-vis-orange-thermal-winter-p.webp",
        "alt": "VTGS WX-AP-P04 (WX-P04) hi-vis orange 300d pu waterproof hi-vis orange thermal winter parka studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-p11-wx-p11-two-tone-hi-vis-orange-black-300d-cold-storage-pa.webp",
        "alt": "VTGS WX-AP-P11 (WX-P11) hi-vis orange/black two-tone hi-vis orange & black 300d cold-storage parka studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-p12-wx-p12-triple-trim-orange-silver-reflective-300d-hi-vis.webp",
        "alt": "VTGS WX-AP-P12 (WX-P12) hi-vis yellow/orange-silver triple-trim orange/silver reflective 300d hi-vis bomber jacket studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-p13-wx-p13-knee-length-cold-storage-insulated-navy-orange-th.webp",
        "alt": "VTGS WX-AP-P13 (WX-P13) dark navy/hi-vis orange knee-length cold-storage insulated navy/orange thermal trench coat studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-p14-wx-p14-two-piece-sub-zero-cold-storage-quilted-parka-tro.webp",
        "alt": "VTGS WX-AP-P14 (WX-P14) dark navy/orange trim two-piece sub-zero cold-storage quilted parka & trouser suit studio view",
        "width": 1000,
        "height": 1000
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
    "uom": "pcs",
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-p09-wx-p09-two-piece-300d-hi-vis-yellow-waterproof-insulated.webp",
        "alt": "VTGS WX-AP-P09 (WX-P09) hi-vis yellow two-piece 300d hi-vis yellow waterproof insulated winter suit studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-P09.pdf"
  },
  {
    "sku": "WX-AP-RC001",
    "name": "VTGS WX-RC001 HF-Welded Heavy PVC/Polyester Two-Piece Industrial Rain Suit",
    "category": "rainwear",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rc001-wx-rc001-hf-welded-heavy-pvc-polyester-two-piece-industr.webp",
        "alt": "VTGS WX-AP-RC001 (WX-RC001) signal yellow hf-welded heavy pvc/polyester two-piece industrial rain suit studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC001.pdf"
  },
  {
    "sku": "WX-AP-RC001BR",
    "name": "VTGS WX-RC001BR Offshore & Port Heavy PVC Jacket + Bib-Trouser Reflective Rain Set",
    "category": "rainwear",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RC001BR) from heavy PVC-coated polyester with 50 mm retroreflective bands on shoulders, torso, arms, and legs. Engineered with storm rain jacket paired with chest-high suspender bib rain pants preventing pressure-wash and wave splashback (20 sets/carton), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1 Waterproof"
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rc001br-wx-rc001br-offshore-port-heavy-pvc-jacket-bib-trouser-re.webp",
        "alt": "VTGS WX-AP-RC001BR (WX-RC001BR) signal yellow/50mm hi-vis offshore & port heavy pvc jacket + bib-trouser reflective rain set studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC001BR.pdf"
  },
  {
    "sku": "WX-AP-RC031",
    "name": "VTGS WX-RC031 170T Seam-Sealed Navy Two-Piece Mesh-Vented Industrial Rain Suit",
    "category": "rainwear",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rc031-wx-rc031-170t-seam-sealed-navy-two-piece-mesh-vented-ind.webp",
        "alt": "VTGS WX-AP-RC031 (WX-RC031) dark navy 170t seam-sealed navy two-piece mesh-vented industrial rain suit studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC031.pdf"
  },
  {
    "sku": "WX-AP-RC031R",
    "name": "VTGS WX-RC031R 170T Seam-Sealed Navy 50mm-Reflective Two-Piece Technical Rain Suit",
    "category": "rainwear",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RC031R) from 170T PVC-coated polyester with tape-sealed seams and 50 mm chest, back, arm, and leg reflectors. Engineered with anti-billow drawcord waist for elevated work, mesh-lined back vent, double storm-flap zipper, and 2 covered pockets (20 sets/carton), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1 Waterproof"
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rc031r-wx-rc031r-170t-seam-sealed-navy-50mm-reflective-two-piec.webp",
        "alt": "VTGS WX-AP-RC031R (WX-RC031R) dark navy/reflective 170t seam-sealed navy 50mm-reflective two-piece technical rain suit studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC031R.pdf"
  },
  {
    "sku": "WX-AP-RC501",
    "name": "VTGS WX-RC501 Tri-Layer PVC/Polyester/PVC Flame-Resistant One-Piece Rain Overall",
    "category": "rainwear",
    "description": "Manufactured at VINATEX VN (VTGS) in Ho Chi Minh City (Style WX-RC501) from self-extinguishing 3-ply PVC/polyester/PVC flame- and light-chemical-resistant laminate. Engineered with one-piece hooded splash overall with concealed snap storm placket and heavy HF-welded seams for refinery turnarounds and tank cleaning (20 pcs/carton), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 (AQL 2.5) export inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "343:2019",
        "rating": "Class 3:1 Waterproof"
      },
      {
        "body": "EN ISO",
        "code": "11612:2015",
        "rating": "A1 (FR Laminate)"
      },
      {
        "body": "EN ISO",
        "code": "14116:2015",
        "rating": "Index 3"
      },
      {
        "body": "NFPA",
        "code": "2112:2018"
      }
    ],
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rc501-wx-rc501-tri-layer-pvc-polyester-pvc-flame-resistant-one.webp",
        "alt": "VTGS WX-AP-RC501 (WX-RC501) olive green tri-layer pvc/polyester/pvc flame-resistant one-piece rain overall studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RC501.pdf"
  },
  {
    "sku": "WX-AP-RF002",
    "name": "VTGS WX-RF002 120 gsm Warp-Knit V-Neck Shoulder & Waist Reflective Safety Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 20,
    "sizes": [
      "Universal (One Size)"
    ],
    "colors": [
      "Hi-Vis Lime",
      "Hi-Vis Orange"
    ],
    "leadTimeDays": 25,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf002-wx-rf002-120-gsm-warp-knit-v-neck-shoulder-waist-reflect.webp",
        "alt": "VTGS WX-AP-RF002 (WX-RF002) hi-vis lime 120 gsm warp-knit v-neck shoulder & waist reflective safety vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF002.pdf"
  },
  {
    "sku": "WX-AP-RF003",
    "name": "VTGS WX-RF003 120 gsm Class-2 Four-Band Hi-Vis Lime Velcro Safety Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf003-wx-rf003-120-gsm-class-2-four-band-hi-vis-lime-velcro-sa.webp",
        "alt": "VTGS WX-AP-RF003 (WX-RF003) hi-vis lime 120 gsm class-2 four-band hi-vis lime velcro safety vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF003.pdf"
  },
  {
    "sku": "WX-AP-RF005",
    "name": "VTGS WX-RF005 120 gsm Round-Neck Twin-Torso Reflective Roadway Vest (Orange)",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf005-wx-rf005-120-gsm-round-neck-twin-torso-reflective-roadwa.webp",
        "alt": "VTGS WX-AP-RF005 (WX-RF005) hi-vis orange 120 gsm round-neck twin-torso reflective roadway vest (orange) studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF005.pdf"
  },
  {
    "sku": "WX-AP-RF006",
    "name": "VTGS WX-RF006 Lightweight 25mm Twin-Band Black-Trimmed Visitor Safety Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf006-wx-rf006-lightweight-25mm-twin-band-black-trimmed-visito.webp",
        "alt": "VTGS WX-AP-RF006 (WX-RF006) hi-vis orange lightweight 25mm twin-band black-trimmed visitor safety vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF006.pdf"
  },
  {
    "sku": "WX-AP-RF009",
    "name": "VTGS WX-RF009 Hi-Vis Orange Contrast Yellow/Silver Twin-Band Safety Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf009-wx-rf009-hi-vis-orange-contrast-yellow-silver-twin-band.webp",
        "alt": "VTGS WX-AP-RF009 (WX-RF009) hi-vis orange/yellow-silver hi-vis orange contrast yellow/silver twin-band safety vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF009.pdf"
  },
  {
    "sku": "WX-AP-RF010",
    "name": "VTGS WX-RF010 Hi-Vis Orange Dual-Width Yellow Reflective Shoulder & Waist Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf010-wx-rf010-hi-vis-orange-dual-width-yellow-reflective-shou.webp",
        "alt": "VTGS WX-AP-RF010 (WX-RF010) hi-vis orange/yellow trim hi-vis orange dual-width yellow reflective shoulder & waist vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF010.pdf"
  },
  {
    "sku": "WX-AP-RF011",
    "name": "VTGS WX-RF011 Heavy Oxford Royal-Blue 4-Pocket Technical Inspector Reflective Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf011-wx-rf011-heavy-oxford-royal-blue-4-pocket-technical-insp.webp",
        "alt": "VTGS WX-AP-RF011 (WX-RF011) royal blue heavy oxford royal-blue 4-pocket technical inspector reflective vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF011.pdf"
  },
  {
    "sku": "WX-AP-RF012",
    "name": "VTGS WX-RF012 Two-Tone Hi-Vis Lime & Orange-Bordered Zip Surveyor Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf012-wx-rf012-two-tone-hi-vis-lime-orange-bordered-zip-survey.webp",
        "alt": "VTGS WX-AP-RF012 (WX-RF012) hi-vis lime/orange trim two-tone hi-vis lime & orange-bordered zip surveyor vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF012.pdf"
  },
  {
    "sku": "WX-AP-RF013",
    "name": "VTGS WX-RF013 Black-Bottom Soil-Shielding Zip Engineer Multi-Pocket Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf013-wx-rf013-black-bottom-soil-shielding-zip-engineer-multi.webp",
        "alt": "VTGS WX-AP-RF013 (WX-RF013) hi-vis lime/black black-bottom soil-shielding zip engineer multi-pocket vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF013.pdf"
  },
  {
    "sku": "WX-AP-RF014",
    "name": "VTGS WX-RF014 Hi-Vis Orange Zip Engineer Vest with Clear ID Holder & Cargo Pockets",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf014-wx-rf014-hi-vis-orange-zip-engineer-vest-with-clear-id-h.webp",
        "alt": "VTGS WX-AP-RF014 (WX-RF014) hi-vis orange hi-vis orange zip engineer vest with clear id holder & cargo pockets studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF014.pdf"
  },
  {
    "sku": "WX-AP-RF015",
    "name": "VTGS WX-RF015 Two-Tone Hi-Vis Lime & Navy Bottom Zip Supervisor Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf015-wx-rf015-two-tone-hi-vis-lime-navy-bottom-zip-supervisor.webp",
        "alt": "VTGS WX-AP-RF015 (WX-RF015) hi-vis lime/navy two-tone hi-vis lime & navy bottom zip supervisor vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF015.pdf"
  },
  {
    "sku": "WX-AP-RF018",
    "name": "VTGS WX-RF018 Color-Matched Zip 4-Flap-Pocket Hi-Vis Yellow Engineer Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf018-wx-rf018-color-matched-zip-4-flap-pocket-hi-vis-yellow-e.webp",
        "alt": "VTGS WX-AP-RF018 (WX-RF018) hi-vis yellow color-matched zip 4-flap-pocket hi-vis yellow engineer vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF018.pdf"
  },
  {
    "sku": "WX-AP-RF021",
    "name": "VTGS WX-RF021 Elastic-Side Breathable Red-Orange Mesh Traffic Marshal Tabard",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf021-wx-rf021-elastic-side-breathable-red-orange-mesh-traffic.webp",
        "alt": "VTGS WX-AP-RF021 (WX-RF021) red-orange mesh elastic-side breathable red-orange mesh traffic marshal tabard studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF021.pdf"
  },
  {
    "sku": "WX-AP-RF024",
    "name": "VTGS WX-RF024 Vertical Yellow-Reflective Side-Elastic Orange Mesh Tabard Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf024-wx-rf024-vertical-yellow-reflective-side-elastic-orange.webp",
        "alt": "VTGS WX-AP-RF024 (WX-RF024) hi-vis orange mesh vertical yellow-reflective side-elastic orange mesh tabard vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF024.pdf"
  },
  {
    "sku": "WX-AP-RF016",
    "name": "VTGS WX-RF016 Compact Lateral-Stripe Black-Bound Hi-Vis Lime Visitor Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf016-wx-rf016-compact-lateral-stripe-black-bound-hi-vis-lime.webp",
        "alt": "VTGS WX-AP-RF016 (WX-RF016) hi-vis lime compact lateral-stripe black-bound hi-vis lime visitor vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF016.pdf"
  },
  {
    "sku": "WX-AP-RF026",
    "name": "VTGS WX-RF026 Vertical Yellow/Silver Triple-Trim Orange Velcro Safety Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf026-wx-rf026-vertical-yellow-silver-triple-trim-orange-velcr.webp",
        "alt": "VTGS WX-AP-RF026 (WX-RF026) hi-vis orange vertical yellow/silver triple-trim orange velcro safety vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF026.pdf"
  },
  {
    "sku": "WX-AP-RF028",
    "name": "VTGS WX-RF028 Microprismatic PVC 50mm-Tape Zip Hi-Vis Orange Roadway Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf028-wx-rf028-microprismatic-pvc-50mm-tape-zip-hi-vis-orange.webp",
        "alt": "VTGS WX-AP-RF028 (WX-RF028) hi-vis orange microprismatic pvc 50mm-tape zip hi-vis orange roadway vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF028.pdf"
  },
  {
    "sku": "WX-AP-RF029",
    "name": "VTGS WX-RF029 Black-Yoke Anti-Soil Upper & Hi-Vis Yellow Engineer ID Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf029-wx-rf029-black-yoke-anti-soil-upper-hi-vis-yellow-engine.webp",
        "alt": "VTGS WX-AP-RF029 (WX-RF029) black/hi-vis yellow black-yoke anti-soil upper & hi-vis yellow engineer id vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF029.pdf"
  },
  {
    "sku": "WX-AP-RF003M",
    "name": "VTGS WX-RF003M Zip-Front Hi-Vis Orange Class-2 Safety Vest with Clear ID Pocket",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf003m-wx-rf003m-zip-front-hi-vis-orange-class-2-safety-vest-wi.webp",
        "alt": "VTGS WX-AP-RF003M (WX-RF003M) hi-vis orange zip-front hi-vis orange class-2 safety vest with clear id pocket studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF003M.pdf"
  },
  {
    "sku": "WX-AP-RF020",
    "name": "VTGS WX-RF020 Stand-Collar Wind-Guard Multi-Pocket Hi-Vis Yellow Utility Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf020-wx-rf020-stand-collar-wind-guard-multi-pocket-hi-vis-yel.webp",
        "alt": "VTGS WX-AP-RF020 (WX-RF020) hi-vis yellow stand-collar wind-guard multi-pocket hi-vis yellow utility vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF020.pdf"
  },
  {
    "sku": "WX-AP-RF004",
    "name": "VTGS WX-RF004 Slim-Fit Machine-Safe Zip Hi-Vis Orange Yellow/Silver Reflective Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf004-wx-rf004-slim-fit-machine-safe-zip-hi-vis-orange-yellow.webp",
        "alt": "VTGS WX-AP-RF004 (WX-RF004) hi-vis orange slim-fit machine-safe zip hi-vis orange yellow/silver reflective vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF004.pdf"
  },
  {
    "sku": "WX-AP-RF032",
    "name": "VTGS WX-RF032 Quick-Buckle Front-Clasp Twin-Pocket Hi-Vis Yellow Safety Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf032-wx-rf032-quick-buckle-front-clasp-twin-pocket-hi-vis-yel.webp",
        "alt": "VTGS WX-AP-RF032 (WX-RF032) hi-vis yellow quick-buckle front-clasp twin-pocket hi-vis yellow safety vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF032.pdf"
  },
  {
    "sku": "WX-AP-RF030",
    "name": "VTGS WX-RF030 Breathable Full-Mesh Zip Hi-Vis Orange Twin-Pocket Safety Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf030-wx-rf030-breathable-full-mesh-zip-hi-vis-orange-twin-poc.webp",
        "alt": "VTGS WX-AP-RF030 (WX-RF030) hi-vis orange mesh breathable full-mesh zip hi-vis orange twin-pocket safety vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF030.pdf"
  },
  {
    "sku": "WX-AP-RF033",
    "name": "VTGS WX-RF033 Ventilated Mesh 4-Pocket Contrast-Trimmed Surveyor Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf033-wx-rf033-ventilated-mesh-4-pocket-contrast-trimmed-surve.webp",
        "alt": "VTGS WX-AP-RF033 (WX-RF033) hi-vis lime/orange trim ventilated mesh 4-pocket contrast-trimmed surveyor vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF033.pdf"
  },
  {
    "sku": "WX-AP-RF025",
    "name": "VTGS WX-RF025 Orange-Piped Prismatic Lime PVC V-Harness Summer Safety Vest",
    "category": "safety_vests",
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
    "uom": "pcs",
    "moq": 300,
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
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-ap-rf025-wx-rf025-orange-piped-prismatic-lime-pvc-v-harness-summe.webp",
        "alt": "VTGS WX-AP-RF025 (WX-RF025) hi-vis lime/orange edge orange-piped prismatic lime pvc v-harness summer safety vest studio view",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-AP-RF025.pdf"
  },
  {
    "sku": "WX-GL-LG001",
    "name": "VTGS LG001 Split Cowhide Leather Striped-Canvas Pasted-Cuff Rigger Glove",
    "category": "hand_protection",
    "description": "Heavy-duty split cowhide leather rigger working glove (Model LG001) reinforced across palm, thumb, index finger, and knuckle strap with breathable striped cotton-drill back and pasted safety cuff for steel handling, rigging, and civil construction. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "3143X"
      },
      {
        "body": "EN ISO",
        "code": "21420:2020"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Abrasion 4"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 12,
    "sizes": [
      "9 (L)",
      "10 (XL)",
      "11 (2XL)"
    ],
    "colors": [
      "Grey Leather/Striped Cuff"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg001-lg001-split-cowhide-leather-striped-canvas-pasted-cuff-r.webp",
        "alt": "VTGS WX-GL-LG001 (LG001) grey leather/striped cuff split cowhide leather striped-canvas pasted-cuff rigger glove studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG001.pdf"
  },
  {
    "sku": "WX-GL-LG004",
    "name": "VTGS LG004 Golden-Yellow Split Cowhide Rubberized-Cuff Heavy Rigger Glove",
    "category": "hand_protection",
    "description": "Selected golden-tan split cowhide leather rigger glove (Model LG004) built with heavy rubberized canvas safety cuff, wing-thumb ergonomics, and soft cotton palm lining for structural steelwork, mining, and timber logistics. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "4144X"
      },
      {
        "body": "EN ISO",
        "code": "21420:2020"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Abrasion 4"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 12,
    "sizes": [
      "9 (L)",
      "10 (XL)",
      "11 (2XL)"
    ],
    "colors": [
      "Amber Yellow"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg004-lg004-golden-yellow-split-cowhide-rubberized-cuff-heavy.webp",
        "alt": "VTGS WX-GL-LG004 (LG004) amber yellow golden-yellow split cowhide rubberized-cuff heavy rigger glove studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG004.pdf"
  },
  {
    "sku": "WX-GL-LG008",
    "name": "VTGS LG008 Double-Palm Teal-Reinforced Split Cowhide Heavy Rigging Glove",
    "category": "hand_protection",
    "description": "Double-palm reinforced split cowhide rigger glove (Model LG008) featuring high-density teal leather overlay across the palm, thumb crotch, and grip fingers to resist wire-rope friction, rebar burrs, and heavy mechanical abrasion. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "4244X"
      },
      {
        "body": "EN ISO",
        "code": "21420:2020"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Puncture 4"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 12,
    "sizes": [
      "9 (L)",
      "10 (XL)",
      "11 (2XL)"
    ],
    "colors": [
      "Teal/Grey Leather"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg008-lg008-double-palm-teal-reinforced-split-cowhide-heavy-ri.webp",
        "alt": "VTGS WX-GL-LG008 (LG008) teal/grey leather double-palm teal-reinforced split cowhide heavy rigging glove studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG008.pdf"
  },
  {
    "sku": "WX-GL-LG009",
    "name": "VTGS LG009 35cm Long-Cuff Natural Split Cowhide MIG/TIG Welding Gauntlet",
    "category": "hand_protection",
    "description": "35 cm extended-gauntlet split cowhide welding glove (Model LG009) providing forearm spatter protection, one-piece back design, and flexible wing-thumb dexterity for MIG/TIG fabrication, sheet-metal assembly, and shipyard fitting. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "3133X"
      },
      {
        "body": "EN",
        "code": "407:2020",
        "rating": "413X4X"
      },
      {
        "body": "EN",
        "code": "12477:2001+A1:2005",
        "rating": "Type A/B"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Heat 3"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 12,
    "sizes": [
      "10 (XL)",
      "11 (2XL)"
    ],
    "colors": [
      "Natural Grey Leather"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg009-lg009-35cm-long-cuff-natural-split-cowhide-mig-tig-weldi.webp",
        "alt": "VTGS WX-GL-LG009 (LG009) natural grey leather 35cm long-cuff natural split cowhide mig/tig welding gauntlet studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG009.pdf"
  },
  {
    "sku": "WX-GL-LG010",
    "name": "VTGS LG010 Royal-Blue Cotton-Lined Split Cowhide Arc & MIG Welding Gauntlet",
    "category": "hand_protection",
    "description": "Insulated royal-blue split cowhide welding gauntlet (Model LG010) constructed with full thermal red cotton fleece lining, welted seams protecting stitching from molten spatter, and 35 cm forearm cuff. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "4143X"
      },
      {
        "body": "EN",
        "code": "407:2020",
        "rating": "413X4X"
      },
      {
        "body": "EN",
        "code": "12477:2001+A1:2005",
        "rating": "Type A"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Heat 4"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 12,
    "sizes": [
      "10 (XL)",
      "11 (2XL)"
    ],
    "colors": [
      "Royal Blue"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg010-lg010-royal-blue-cotton-lined-split-cowhide-arc-mig-weld.webp",
        "alt": "VTGS WX-GL-LG010 (LG010) royal blue royal-blue cotton-lined split cowhide arc & mig welding gauntlet studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG010.pdf"
  },
  {
    "sku": "WX-GL-LG013",
    "name": "VTGS LG013 7-Gauge Seamless Bleached Cotton Knitted General-Handling Glove",
    "category": "hand_protection",
    "description": "Breathable 7-gauge seamless poly-cotton string-knit working glove (Model LG013) with elasticated overlocked rib wrist—ideal for light warehouse packaging, component inspection, and thermal liner use. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN ISO",
        "code": "21420:2020"
      },
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "1131X"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Abrasion 1"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 20,
    "sizes": [
      "8 (M)",
      "9 (L)",
      "10 (XL)"
    ],
    "colors": [
      "Natural Bleached White"
    ],
    "leadTimeDays": 25,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg013-lg013-7-gauge-seamless-bleached-cotton-knitted-general-h.webp",
        "alt": "VTGS WX-GL-LG013 (LG013) natural bleached white 7-gauge seamless bleached cotton knitted general-handling glove studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG013.pdf"
  },
  {
    "sku": "WX-GL-LG015",
    "name": "VTGS LG015 10-Gauge Black PVC Micro-Dotted Anti-Slip Logistics Knit Glove",
    "category": "hand_protection",
    "description": "High-dexterity 10-gauge seamless knitted poly-cotton glove (Model LG015) coated across the palm and fingers with dense black PVC grip dots for carton handling, parcel sorting, and dry assembly lines. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "2141X"
      },
      {
        "body": "EN ISO",
        "code": "21420:2020"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Abrasion 2"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 20,
    "sizes": [
      "8 (M)",
      "9 (L)",
      "10 (XL)"
    ],
    "colors": [
      "White/Black PVC Dots"
    ],
    "leadTimeDays": 25,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg015-lg015-10-gauge-black-pvc-micro-dotted-anti-slip-logistic.webp",
        "alt": "VTGS WX-GL-LG015 (LG015) white/black pvc dots 10-gauge black pvc micro-dotted anti-slip logistics knit glove studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG015.pdf"
  },
  {
    "sku": "WX-GL-LG016",
    "name": "VTGS LG016 Cotton-Drill Canvas Back & Black PVC-Dotted Knit-Wrist Work Glove",
    "category": "hand_protection",
    "description": "Cut-and-sewn woven cotton-drill working glove (Model LG016) combining a black PVC-dotted non-slip palm with a snug crimson rib-knit wrist cuff that blocks dust and woodchips in carpentry and plant maintenance. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "2131X"
      },
      {
        "body": "EN ISO",
        "code": "21420:2020"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Abrasion 2"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 20,
    "sizes": [
      "9 (L)",
      "10 (XL)"
    ],
    "colors": [
      "Natural Cream/Crimson Wrist"
    ],
    "leadTimeDays": 25,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg016-lg016-cotton-drill-canvas-back-black-pvc-dotted-knit-wri.webp",
        "alt": "VTGS WX-GL-LG016 (LG016) natural cream/crimson wrist cotton-drill canvas back & black pvc-dotted knit-wrist work glove studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG016.pdf"
  },
  {
    "sku": "WX-GL-LG018",
    "name": "VTGS LG018 10G White Cotton Red Crinkle-Latex Palm Construction Grip Glove",
    "category": "hand_protection",
    "description": "Seamless 10-gauge white cotton-poly liner dipped with vulcanized red crinkle-finish natural latex across the palm and fingertips (Model LG018), delivering high wet/dry grip on scaffolding, concrete blocks, and tools. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "2142X"
      },
      {
        "body": "EN ISO",
        "code": "21420:2020"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Puncture 2"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 12,
    "sizes": [
      "8 (M)",
      "9 (L)",
      "10 (XL)"
    ],
    "colors": [
      "White/Red Latex"
    ],
    "leadTimeDays": 25,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg018-lg018-10g-white-cotton-red-crinkle-latex-palm-constructi.webp",
        "alt": "VTGS WX-GL-LG018 (LG018) white/red latex 10g white cotton red crinkle-latex palm construction grip glove studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG018.pdf"
  },
  {
    "sku": "WX-GL-LG019",
    "name": "VTGS LG019 10G Yellow Cotton Heavy Green Wrinkle-Latex Glass & Masonry Glove",
    "category": "hand_protection",
    "description": "High-visibility 10-gauge yellow cotton liner reinforced with thick green wrinkle-palm natural latex coating (Model LG019) engineered for sheet-glass handling, ceramic tile installation, and civil masonry. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "3142X"
      },
      {
        "body": "EN ISO",
        "code": "21420:2020"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Abrasion 3"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 12,
    "sizes": [
      "8 (M)",
      "9 (L)",
      "10 (XL)"
    ],
    "colors": [
      "Hi-Vis Yellow/Green Latex"
    ],
    "leadTimeDays": 25,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg019-lg019-10g-yellow-cotton-heavy-green-wrinkle-latex-glass.webp",
        "alt": "VTGS WX-GL-LG019 (LG019) hi-vis yellow/green latex 10g yellow cotton heavy green wrinkle-latex glass & masonry glove studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG019.pdf"
  },
  {
    "sku": "WX-GL-LG022",
    "name": "VTGS LG022 Fully Red PVC-Coated Interlock-Lined Knit-Wrist Oil & Petrochemical Glove",
    "category": "hand_protection",
    "description": "360-degree fully dipped red PVC liquid-repellent working glove (Model LG022) over a soft cotton-interlock liner with elasticated knit wrist—blocking hydraulic oils, greases, and mild industrial detergents. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "4121X"
      },
      {
        "body": "EN ISO",
        "code": "374-1:2016",
        "rating": "Type B"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Abrasion 4"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 12,
    "sizes": [
      "9 (L)",
      "10 (XL)"
    ],
    "colors": [
      "Signal Red/Cream Cuff"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg022-lg022-fully-red-pvc-coated-interlock-lined-knit-wrist-oi.webp",
        "alt": "VTGS WX-GL-LG022 (LG022) signal red/cream cuff fully red pvc-coated interlock-lined knit-wrist oil & petrochemical glove studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG022.pdf"
  },
  {
    "sku": "WX-GL-LG027",
    "name": "VTGS LG027 13G White Nylon White PU-Palm Electronics & Clean-Assembly Glove",
    "category": "hand_protection",
    "description": "Low-lint 13-gauge seamless white nylon liner with flexible white polyurethane (PU) palm coating (Model LG027) preventing fingerprint contamination in FDI electronics, PCB assembly, optical QA, and precision packaging. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "3131X"
      },
      {
        "body": "EN ISO",
        "code": "21420:2020"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Abrasion 3"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 12,
    "sizes": [
      "6 (XS)",
      "7 (S)",
      "8 (M)",
      "9 (L)",
      "10 (XL)"
    ],
    "colors": [
      "Cleanroom White"
    ],
    "leadTimeDays": 25,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg027-lg027-13g-white-nylon-white-pu-palm-electronics-clean-as.webp",
        "alt": "VTGS WX-GL-LG027 (LG027) cleanroom white 13g white nylon white pu-palm electronics & clean-assembly glove studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG027.pdf"
  },
  {
    "sku": "WX-GL-LG031",
    "name": "VTGS LG031 Heavy Red PVC Interlock-Lined Chemical & Refinery Gauntlet (27–45cm)",
    "category": "hand_protection",
    "description": "Extended-sleeve double-dipped red PVC chemical gauntlet (Model LG031) lined with absorbent cotton interlock fabric—engineered in 27 cm to 45 cm lengths for petrochemical washdowns, acid/alkali handling, and tank maintenance. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "4121X"
      },
      {
        "body": "EN ISO",
        "code": "374-1:2016",
        "rating": "Type B (JKL)"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Abrasion 4"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 12,
    "sizes": [
      "27cm",
      "30cm",
      "35cm",
      "40cm",
      "45cm"
    ],
    "colors": [
      "Chemical Red"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg031-lg031-heavy-red-pvc-interlock-lined-chemical-refinery-ga.webp",
        "alt": "VTGS WX-GL-LG031 (LG031) chemical red heavy red pvc interlock-lined chemical & refinery gauntlet (27–45cm) studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG031.pdf"
  },
  {
    "sku": "WX-GL-LG034",
    "name": "VTGS LG034 Heavy-Duty Black Industrial Natural-Rubber Acid & Alkali Gauntlet",
    "category": "hand_protection",
    "description": "Thick industrial black natural-rubber chemical gauntlet (Model LG034) with high-visibility orange drip-catching rolled cuff and diamond-textured palm for electroplating, wastewater treatment, battery plants, and heavy sanitation. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with ISO 2859-1 (AQL 2.5) pre-shipment inspection.",
    "standards": [
      {
        "body": "EN",
        "code": "388:2016+A1:2018",
        "rating": "3121X"
      },
      {
        "body": "EN ISO",
        "code": "374-1:2016",
        "rating": "Type A (AKLMPT)"
      },
      {
        "body": "ANSI/ISEA",
        "code": "105-2016",
        "rating": "Chemical Splash"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 12,
    "sizes": [
      "9 (L)",
      "10 (XL)",
      "11 (2XL)"
    ],
    "colors": [
      "Black/Orange Rolled Cuff"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-gl-lg034-lg034-heavy-duty-black-industrial-natural-rubber-acid-al.webp",
        "alt": "VTGS WX-GL-LG034 (LG034) black/orange rolled cuff heavy-duty black industrial natural-rubber acid & alkali gauntlet studio product pair",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-GL-LG034.pdf"
  },
  {
    "sku": "WX-HH-SH188",
    "name": "VTGS SH188 Non-Vented Dielectric-Ready Triple-Rib HDPE/ABS Safety Helmet",
    "category": "head_protection",
    "description": "Non-vented triple-ribbed HDPE/ABS safety helmet (Model SH188) with 4-point suspension, rain-trough brim, and 30 mm universal accessory slots for M&E utilities, electrical installation, and general manufacturing. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with custom pad-printed corporate logo options.",
    "standards": [
      {
        "body": "EN",
        "code": "397:2012+A1:2012",
        "rating": "440 V a.c."
      },
      {
        "body": "ANSI/ISEA",
        "code": "Z89.1-2014 (R2019)",
        "rating": "Type I, Class E/G"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 20,
    "sizes": [
      "Adjustable (52–62 cm)"
    ],
    "colors": [
      "White",
      "Yellow",
      "Royal Blue",
      "Orange",
      "Green"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-hh-sh188-sh188-non-vented-dielectric-ready-triple-rib-hdpe-abs-sa.webp",
        "alt": "VTGS WX-HH-SH188 (SH188) non-vented dielectric-ready triple-rib hdpe/abs safety helmet studio profile",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-HH-SH188.pdf"
  },
  {
    "sku": "WX-HH-SH103",
    "name": "VTGS SH103 6-Vent Airflow Tropical HDPE/ABS Woven-Strap Safety Helmet",
    "category": "head_protection",
    "description": "Upper-crown 6-port ventilated HDPE/ABS safety helmet (Model SH103) with 4-point cross-woven nylon webbing suspension reducing internal heat buildup during hot-climate engineering and shipyard shifts. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with custom pad-printed corporate logo options.",
    "standards": [
      {
        "body": "EN",
        "code": "397:2012+A1:2012",
        "rating": "Vented Airflow"
      },
      {
        "body": "ANSI/ISEA",
        "code": "Z89.1-2014 (R2019)",
        "rating": "Type I, Class C"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 20,
    "sizes": [
      "Adjustable (52–62 cm)"
    ],
    "colors": [
      "Yellow",
      "White",
      "Royal Blue",
      "Red",
      "Green"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-hh-sh103-sh103-6-vent-airflow-tropical-hdpe-abs-woven-strap-safet.webp",
        "alt": "VTGS WX-HH-SH103 (SH103) 6-vent airflow tropical hdpe/abs woven-strap safety helmet studio profile",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-HH-SH103.pdf"
  },
  {
    "sku": "WX-HH-SH168",
    "name": "VTGS SH168 Short-Peak Rigging & Scaffolding Wide-Vision HDPE/ABS Helmet",
    "category": "head_protection",
    "description": "Compact short-peak HDPE/ABS safety helmet (Model SH168) with 4-point textile webbing cradle expanding upward field-of-vision for scaffolding erectors, crane signalers, and confined-space technicians. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with custom pad-printed corporate logo options.",
    "standards": [
      {
        "body": "EN",
        "code": "397:2012+A1:2012"
      },
      {
        "body": "ANSI/ISEA",
        "code": "Z89.1-2014 (R2019)",
        "rating": "Type I, Class G"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 20,
    "sizes": [
      "Adjustable (52–62 cm)"
    ],
    "colors": [
      "White",
      "Yellow",
      "Royal Blue",
      "Red",
      "Orange"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-hh-sh168-sh168-short-peak-rigging-scaffolding-wide-vision-hdpe-ab.webp",
        "alt": "VTGS WX-HH-SH168 (SH168) short-peak rigging & scaffolding wide-vision hdpe/abs helmet studio profile",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-HH-SH168.pdf"
  },
  {
    "sku": "WX-HH-SH123",
    "name": "VTGS SH123 6-Point Suspension Multi-Ribbed Heavy-Duty HDPE Safety Helmet",
    "category": "head_protection",
    "description": "Multi-ribbed high-density polyethylene (HDPE) industrial helmet (Model SH123) dispersing impact energy across a 6-point suspension harness with pin-lock/ratchet headband adjustment (52–62 cm). Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with custom pad-printed corporate logo options.",
    "standards": [
      {
        "body": "EN",
        "code": "397:2012+A1:2012",
        "rating": "6-Point Cradle"
      },
      {
        "body": "ANSI/ISEA",
        "code": "Z89.1-2014 (R2019)",
        "rating": "Type I, Class E/G"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 20,
    "sizes": [
      "Adjustable (52–62 cm)"
    ],
    "colors": [
      "Yellow",
      "White",
      "Royal Blue",
      "Red",
      "Green"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-hh-sh123-sh123-6-point-suspension-multi-ribbed-heavy-duty-hdpe-sa.webp",
        "alt": "VTGS WX-HH-SH123 (SH123) 6-point suspension multi-ribbed heavy-duty hdpe safety helmet studio profile",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-HH-SH123.pdf"
  },
  {
    "sku": "WX-HH-SH158",
    "name": "VTGS SH158 Smooth-Dome Pad-Print Ready Visitor & Site-Engineer ABS/HDPE Helmet",
    "category": "head_protection",
    "description": "Clean front-panel ABS/HDPE safety helmet (Model SH158) optimized for crisp multi-colour corporate logo pad-printing, equipped with 4-point suspension and rain-channel perimeter. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with custom pad-printed corporate logo options.",
    "standards": [
      {
        "body": "EN",
        "code": "397:2012+A1:2012"
      },
      {
        "body": "ANSI/ISEA",
        "code": "Z89.1-2014 (R2019)",
        "rating": "Type I, Class G"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 20,
    "sizes": [
      "Adjustable (52–62 cm)"
    ],
    "colors": [
      "White",
      "Yellow",
      "Royal Blue",
      "Red",
      "Green"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-hh-sh158-sh158-smooth-dome-pad-print-ready-visitor-site-engineer.webp",
        "alt": "VTGS WX-HH-SH158 (SH158) smooth-dome pad-print ready visitor & site-engineer abs/hdpe helmet studio profile",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-HH-SH158.pdf"
  },
  {
    "sku": "WX-HH-SH228",
    "name": "VTGS SH228 Ventilated ABS-Shell Baseball-Style Industrial Assembly Bump Cap",
    "category": "head_protection",
    "description": "Ergonomic baseball-cap profile industrial bump cap (Model SH228) housing an internal high-density ABS impact shell with EVA foam cushion pad and brass side ventilation eyelets for automotive, aviation, and FDI assembly lines. Supplied under WORKX® B2B export quality control by VINATEX VN (VTGS) with custom pad-printed corporate logo options.",
    "standards": [
      {
        "body": "EN",
        "code": "812:2012",
        "rating": "Industrial Bump Cap"
      },
      {
        "body": "ANSI/ISEA",
        "code": "101-2014",
        "rating": "Light Assembly"
      }
    ],
    "uom": "pcs",
    "moq": 300,
    "orderIncrement": 20,
    "sizes": [
      "Adjustable (52–62 cm)"
    ],
    "colors": [
      "Dark Navy",
      "Royal Blue",
      "Yellow",
      "Red",
      "Green"
    ],
    "leadTimeDays": 30,
    "priceVisibility": "on_request",
    "images": [
      {
        "url": "/images/products/wx-hh-sh228-sh228-ventilated-abs-shell-baseball-style-industrial-ass.webp",
        "alt": "VTGS WX-HH-SH228 (SH228) ventilated abs-shell baseball-style industrial assembly bump cap studio profile",
        "width": 1000,
        "height": 1000
      }
    ],
    "datasheetUrl": "/datasheets/WX-HH-SH228.pdf"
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
  if (p.moq !== 300) issues.push(`${p.sku}: moq must be 300 pcs`);
  if (!isPositiveInt(p.orderIncrement)) issues.push(`${p.sku}: orderIncrement must be a positive integer`);
  if (isPositiveInt(p.moq) && isPositiveInt(p.orderIncrement) && p.moq % p.orderIncrement !== 0) {
    issues.push(`${p.sku}: moq must be a multiple of orderIncrement`);
  }
  if (p.priceVisibility !== "on_request") {
    issues.push(`${p.sku}: priceVisibility must be on_request`);
  }
  if (p.standards.length === 0) issues.push(`${p.sku}: needs at least one standard`);
  if (p.sizes.length === 0 || p.colors.length === 0) issues.push(`${p.sku}: needs sizes and colors`);
  if (p.images.length === 0) issues.push(`${p.sku}: needs at least one product image`);
  for (const img of p.images) {
    if (!img.url.startsWith(`/images/products/${p.sku.toLowerCase()}-`) || !img.url.endsWith(".webp")) {
      issues.push(`${p.sku}: image ${img.url} must match /images/products/${p.sku.toLowerCase()}-*.webp`);
    }
    if (img.width !== 1000 || img.height !== 1000) {
      issues.push(`${p.sku}: image ${img.url} must be 1000x1000 uniform studio frame`);
    }
    if (img.alt.trim().length < 15) {
      issues.push(`${p.sku}: image ${img.url} needs descriptive alt text`);
    }
  }
  return issues;
}
