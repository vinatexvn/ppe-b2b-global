/**
 * Strict server-side validation for contextual B2B GEO conversion submissions:
 * 1. protective_fabrics      — TH Textile fabric-by-the-meter RFQ (fiber/code, GSM, meters, color)
 * 2. garment_manufacturing   — VTGS / WORKX® OEM & uniform manufacturing RFQ (tech pack/sample, spec, qty, timeline)
 * 3. safety_equipment        — WORKX® PPE RFQ (equipment items, required standards/dossiers, qty, delivery point)
 * 4. consolidated_bundle     — Single-vendor cross-sell bundle (fabric/uniforms + safety equipment on 1 quote & 1 GTGT dossier)
 * 5. swatch_and_dossier      — Low-friction supplier evaluation buffer (TH Textile swatch card + VTGS-WORKX® capability dossier)
 *
 * Unknown fields are rejected, HTML tags and control characters are stripped, and string/integer bounds are enforced.
 */

import { cleanText, type FieldError } from "@/lib/rfq/validate";

export type B2bLeadInquiryType =
  | "protective_fabrics"
  | "garment_manufacturing"
  | "safety_equipment"
  | "consolidated_bundle"
  | "swatch_and_dossier";

export type TechPackStatus =
  | "tech_pack_cad"
  | "physical_sample"
  | "workx_standard_pattern";

export type SwatchRequestedPack =
  | "swatch_card_th"
  | "capability_dossier_vtgs_workx"
  | "both_swatch_and_dossier";

export type FabricMeterTier = "T1 (< 500 m)" | "T2 (500 – 2.999 m)" | "T3 (≥ 3.000 m)";

export function classifyFabricMeterTier(meters: number): FabricMeterTier {
  if (meters >= 3000) return "T3 (≥ 3.000 m)";
  if (meters >= 500) return "T2 (500 – 2.999 m)";
  return "T1 (< 500 m)";
}

export const LEAD_LIMITS = {
  companyName: { min: 2, max: 200 },
  contactName: { min: 2, max: 120 },
  buyerRole: { max: 100 },
  email: { max: 254 },
  phoneOrZalo: { min: 6, max: 40 },
  sourcePagePath: { min: 1, max: 160 },
  industrySlug: { max: 80 },
  notes: { max: 1500 },
  fiberAndCode: { min: 2, max: 180 },
  targetGsm: { min: 2, max: 60 },
  colorRequirement: { min: 2, max: 180 },
  garmentSpec: { min: 3, max: 300 },
  deliveryTimeline: { min: 2, max: 180 },
  equipmentItems: { min: 3, max: 260 },
  requiredStandards: { min: 2, max: 220 },
  deliveryLocation: { min: 2, max: 220 },
  bundleItems: { min: 5, max: 500 },
  estimatedHeadcountOrQty: { min: 2, max: 160 },
  targetFabricCodes: { max: 240 },
  shippingAddress: { min: 5, max: 300 },
  meters: { min: 1, max: 1_000_000 },
  quantity: { min: 1, max: 500_000 },
} as const;

interface CommonLeadFields {
  readonly companyName: string;
  readonly contactName: string;
  readonly buyerRole?: string;
  readonly email: string;
  readonly phoneOrZalo: string;
  readonly sourcePagePath: string;
  readonly industrySlug?: string;
  readonly notes?: string;
}

export interface ProtectiveFabricsLead extends CommonLeadFields {
  readonly inquiryType: "protective_fabrics";
  readonly fiberAndCode: string;
  readonly targetGsm: string;
  readonly estimatedMeters: number;
  readonly fabricTier: FabricMeterTier;
  readonly colorRequirement: string;
}

export interface GarmentManufacturingLead extends CommonLeadFields {
  readonly inquiryType: "garment_manufacturing";
  readonly techPackStatus: TechPackStatus;
  readonly garmentSpec: string;
  readonly estimatedQuantity: number;
  readonly deliveryTimeline: string;
}

export interface SafetyEquipmentLead extends CommonLeadFields {
  readonly inquiryType: "safety_equipment";
  readonly equipmentItems: string;
  readonly requiredStandards: string;
  readonly estimatedQuantity: number;
  readonly deliveryLocation: string;
}

export interface ConsolidatedBundleLead extends CommonLeadFields {
  readonly inquiryType: "consolidated_bundle";
  readonly bundleItems: string;
  readonly estimatedHeadcountOrQty: string;
  readonly deliveryLocation: string;
}

export interface SwatchAndDossierLead extends CommonLeadFields {
  readonly inquiryType: "swatch_and_dossier";
  readonly requestedPack: SwatchRequestedPack;
  readonly targetFabricCodes?: string;
  readonly shippingAddress: string;
}

export type B2bLeadInput =
  | ProtectiveFabricsLead
  | GarmentManufacturingLead
  | SafetyEquipmentLead
  | ConsolidatedBundleLead
  | SwatchAndDossierLead;

export type LeadParseResult =
  | { readonly ok: true; readonly value: B2bLeadInput }
  | { readonly ok: false; readonly errors: readonly FieldError[] };

const COMMON_KEYS = [
  "inquiryType",
  "companyName",
  "contactName",
  "buyerRole",
  "email",
  "phoneOrZalo",
  "sourcePagePath",
  "industrySlug",
  "notes",
] as const;

const ALLOWED_KEYS_BY_TYPE: Record<B2bLeadInquiryType, ReadonlySet<string>> = {
  protective_fabrics: new Set([
    ...COMMON_KEYS,
    "fiberAndCode",
    "targetGsm",
    "estimatedMeters",
    "colorRequirement",
  ]),
  garment_manufacturing: new Set([
    ...COMMON_KEYS,
    "techPackStatus",
    "garmentSpec",
    "estimatedQuantity",
    "deliveryTimeline",
  ]),
  safety_equipment: new Set([
    ...COMMON_KEYS,
    "equipmentItems",
    "requiredStandards",
    "estimatedQuantity",
    "deliveryLocation",
  ]),
  consolidated_bundle: new Set([
    ...COMMON_KEYS,
    "bundleItems",
    "estimatedHeadcountOrQty",
    "deliveryLocation",
  ]),
  swatch_and_dossier: new Set([
    ...COMMON_KEYS,
    "requestedPack",
    "targetFabricCodes",
    "shippingAddress",
  ]),
};

const ALL_INQUIRY_TYPES = new Set<B2bLeadInquiryType>([
  "protective_fabrics",
  "garment_manufacturing",
  "safety_equipment",
  "consolidated_bundle",
  "swatch_and_dossier",
]);

const TECH_PACK_STATUSES = new Set<TechPackStatus>([
  "tech_pack_cad",
  "physical_sample",
  "workx_standard_pattern",
]);

const SWATCH_PACKS = new Set<SwatchRequestedPack>([
  "swatch_card_th",
  "capability_dossier_vtgs_workx",
  "both_swatch_and_dossier",
]);

const EMAIL_RE =
  /^[^\s@<>()[\]\\,;:"]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/;
const PHONE_RE = /^[0-9+\-().\s]{6,40}$/;

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function readText(
  obj: Record<string, unknown>,
  key: string,
  errors: FieldError[],
  opts: { required: boolean; min?: number; max: number; singleLine?: boolean },
): string | undefined {
  const raw = obj[key];
  if (raw === undefined || raw === null || raw === "") {
    if (opts.required) errors.push({ path: key, message: "Trường bắt buộc." });
    return undefined;
  }
  if (typeof raw !== "string") {
    errors.push({ path: key, message: "Phải là chuỗi ký tự." });
    return undefined;
  }
  const cleaned = cleanText(raw);
  const val = opts.singleLine ? cleaned.replace(/\s*[\r\n]+\s*/g, " ") : cleaned;
  if (opts.min !== undefined && val.length < opts.min) {
    errors.push({ path: key, message: `Tối thiểu ${opts.min} ký tự.` });
  } else if (val.length > opts.max) {
    errors.push({ path: key, message: `Tối đa ${opts.max} ký tự.` });
  } else if (opts.required && val.length === 0) {
    errors.push({ path: key, message: "Trường bắt buộc." });
  }
  return val.length > 0 ? val : undefined;
}

function readPositiveInt(
  obj: Record<string, unknown>,
  key: string,
  errors: FieldError[],
  bounds: { min: number; max: number },
): number | undefined {
  const raw = obj[key];
  if (raw === undefined || raw === null || raw === "") {
    errors.push({ path: key, message: "Trường bắt buộc." });
    return undefined;
  }
  if (typeof raw !== "number" || !Number.isInteger(raw)) {
    errors.push({ path: key, message: "Phải là số nguyên." });
    return undefined;
  }
  if (raw < bounds.min || raw > bounds.max) {
    errors.push({
      path: key,
      message: `Phải nằm trong khoảng ${bounds.min} đến ${bounds.max.toLocaleString("en-US")}.`,
    });
    return undefined;
  }
  return raw;
}

export function parseB2bLead(body: unknown): LeadParseResult {
  if (!isRecord(body)) {
    return { ok: false, errors: [{ path: "", message: "Payload phải là đối tượng JSON." }] };
  }

  const rawType = body.inquiryType;
  if (typeof rawType !== "string" || !ALL_INQUIRY_TYPES.has(rawType as B2bLeadInquiryType)) {
    return {
      ok: false,
      errors: [{ path: "inquiryType", message: "Loại yêu cầu không hợp lệ." }],
    };
  }
  const inquiryType = rawType as B2bLeadInquiryType;
  const allowedKeys = ALLOWED_KEYS_BY_TYPE[inquiryType];

  const errors: FieldError[] = [];
  for (const k of Object.keys(body)) {
    if (!allowedKeys.has(k)) {
      errors.push({ path: k, message: "Trường không được phép." });
    }
  }

  const companyName = readText(body, "companyName", errors, {
    required: true,
    singleLine: true,
    ...LEAD_LIMITS.companyName,
  });
  const contactName = readText(body, "contactName", errors, {
    required: true,
    singleLine: true,
    ...LEAD_LIMITS.contactName,
  });
  const buyerRole = readText(body, "buyerRole", errors, {
    required: false,
    singleLine: true,
    ...LEAD_LIMITS.buyerRole,
  });
  const emailRaw = readText(body, "email", errors, {
    required: true,
    singleLine: true,
    ...LEAD_LIMITS.email,
  });
  const email = emailRaw?.toLowerCase();
  if (email !== undefined && !EMAIL_RE.test(email)) {
    errors.push({ path: "email", message: "Địa chỉ email không hợp lệ." });
  }

  const phoneOrZalo = readText(body, "phoneOrZalo", errors, {
    required: true,
    singleLine: true,
    ...LEAD_LIMITS.phoneOrZalo,
  });
  if (phoneOrZalo !== undefined && !PHONE_RE.test(phoneOrZalo)) {
    errors.push({ path: "phoneOrZalo", message: "Số điện thoại / Zalo không hợp lệ." });
  }

  const sourcePagePath = readText(body, "sourcePagePath", errors, {
    required: true,
    singleLine: true,
    ...LEAD_LIMITS.sourcePagePath,
  });
  if (sourcePagePath !== undefined && !sourcePagePath.startsWith("/")) {
    errors.push({ path: "sourcePagePath", message: "Đường dẫn trang nguồn phải bắt đầu bằng '/'." });
  }

  const industrySlug = readText(body, "industrySlug", errors, {
    required: false,
    singleLine: true,
    ...LEAD_LIMITS.industrySlug,
  });
  const notes = readText(body, "notes", errors, {
    required: false,
    ...LEAD_LIMITS.notes,
  });

  const buildCommon = (): CommonLeadFields | undefined => {
    if (
      companyName === undefined ||
      contactName === undefined ||
      email === undefined ||
      phoneOrZalo === undefined ||
      sourcePagePath === undefined
    ) {
      return undefined;
    }
    return {
      companyName,
      contactName,
      email,
      phoneOrZalo,
      sourcePagePath,
      ...(buyerRole !== undefined && { buyerRole }),
      ...(industrySlug !== undefined && { industrySlug }),
      ...(notes !== undefined && { notes }),
    };
  };

  if (inquiryType === "protective_fabrics") {
    const fiberAndCode = readText(body, "fiberAndCode", errors, {
      required: true,
      singleLine: true,
      ...LEAD_LIMITS.fiberAndCode,
    });
    const targetGsm = readText(body, "targetGsm", errors, {
      required: true,
      singleLine: true,
      ...LEAD_LIMITS.targetGsm,
    });
    const estimatedMeters = readPositiveInt(body, "estimatedMeters", errors, LEAD_LIMITS.meters);
    const colorRequirement = readText(body, "colorRequirement", errors, {
      required: true,
      singleLine: true,
      ...LEAD_LIMITS.colorRequirement,
    });
    const common = buildCommon();
    if (
      errors.length > 0 ||
      !common ||
      !fiberAndCode ||
      !targetGsm ||
      estimatedMeters === undefined ||
      !colorRequirement
    ) {
      return { ok: false, errors };
    }
    return {
      ok: true,
      value: {
        ...common,
        inquiryType,
        fiberAndCode,
        targetGsm,
        estimatedMeters,
        fabricTier: classifyFabricMeterTier(estimatedMeters),
        colorRequirement,
      },
    };
  }

  if (inquiryType === "garment_manufacturing") {
    const rawStatus = body.techPackStatus;
    let techPackStatus: TechPackStatus | undefined;
    if (typeof rawStatus !== "string" || !TECH_PACK_STATUSES.has(rawStatus as TechPackStatus)) {
      errors.push({ path: "techPackStatus", message: "Chọn tình trạng mẫu hoặc tài liệu kỹ thuật hợp lệ." });
    } else {
      techPackStatus = rawStatus as TechPackStatus;
    }
    const garmentSpec = readText(body, "garmentSpec", errors, {
      required: true,
      singleLine: true,
      ...LEAD_LIMITS.garmentSpec,
    });
    const estimatedQuantity = readPositiveInt(
      body,
      "estimatedQuantity",
      errors,
      LEAD_LIMITS.quantity,
    );
    const deliveryTimeline = readText(body, "deliveryTimeline", errors, {
      required: true,
      singleLine: true,
      ...LEAD_LIMITS.deliveryTimeline,
    });
    const common = buildCommon();
    if (
      errors.length > 0 ||
      !common ||
      !techPackStatus ||
      !garmentSpec ||
      estimatedQuantity === undefined ||
      !deliveryTimeline
    ) {
      return { ok: false, errors };
    }
    return {
      ok: true,
      value: {
        ...common,
        inquiryType,
        techPackStatus,
        garmentSpec,
        estimatedQuantity,
        deliveryTimeline,
      },
    };
  }

  if (inquiryType === "safety_equipment") {
    const equipmentItems = readText(body, "equipmentItems", errors, {
      required: true,
      singleLine: true,
      ...LEAD_LIMITS.equipmentItems,
    });
    const requiredStandards = readText(body, "requiredStandards", errors, {
      required: true,
      singleLine: true,
      ...LEAD_LIMITS.requiredStandards,
    });
    const estimatedQuantity = readPositiveInt(
      body,
      "estimatedQuantity",
      errors,
      LEAD_LIMITS.quantity,
    );
    const deliveryLocation = readText(body, "deliveryLocation", errors, {
      required: true,
      singleLine: true,
      ...LEAD_LIMITS.deliveryLocation,
    });
    const common = buildCommon();
    if (
      errors.length > 0 ||
      !common ||
      !equipmentItems ||
      !requiredStandards ||
      estimatedQuantity === undefined ||
      !deliveryLocation
    ) {
      return { ok: false, errors };
    }
    return {
      ok: true,
      value: {
        ...common,
        inquiryType,
        equipmentItems,
        requiredStandards,
        estimatedQuantity,
        deliveryLocation,
      },
    };
  }

  if (inquiryType === "consolidated_bundle") {
    const bundleItems = readText(body, "bundleItems", errors, {
      required: true,
      ...LEAD_LIMITS.bundleItems,
    });
    const estimatedHeadcountOrQty = readText(body, "estimatedHeadcountOrQty", errors, {
      required: true,
      singleLine: true,
      ...LEAD_LIMITS.estimatedHeadcountOrQty,
    });
    const deliveryLocation = readText(body, "deliveryLocation", errors, {
      required: true,
      singleLine: true,
      ...LEAD_LIMITS.deliveryLocation,
    });
    const common = buildCommon();
    if (errors.length > 0 || !common || !bundleItems || !estimatedHeadcountOrQty || !deliveryLocation) {
      return { ok: false, errors };
    }
    return {
      ok: true,
      value: {
        ...common,
        inquiryType,
        bundleItems,
        estimatedHeadcountOrQty,
        deliveryLocation,
      },
    };
  }

  // swatch_and_dossier
  const rawPack = body.requestedPack;
  let requestedPack: SwatchRequestedPack | undefined;
  if (typeof rawPack !== "string" || !SWATCH_PACKS.has(rawPack as SwatchRequestedPack)) {
    errors.push({ path: "requestedPack", message: "Chọn bộ mẫu vải hoặc hồ sơ năng lực hợp lệ." });
  } else {
    requestedPack = rawPack as SwatchRequestedPack;
  }
  const targetFabricCodes = readText(body, "targetFabricCodes", errors, {
    required: false,
    singleLine: true,
    ...LEAD_LIMITS.targetFabricCodes,
  });
  const shippingAddress = readText(body, "shippingAddress", errors, {
    required: true,
    singleLine: true,
    ...LEAD_LIMITS.shippingAddress,
  });
  const common = buildCommon();
  if (errors.length > 0 || !common || !requestedPack || !shippingAddress) {
    return { ok: false, errors };
  }
  return {
    ok: true,
    value: {
      ...common,
      inquiryType,
      requestedPack,
      ...(targetFabricCodes !== undefined && { targetFabricCodes }),
      shippingAddress,
    },
  };
}
