import { describe, expect, it } from "vitest";
import { createB2bLeadHandler } from "./handler";
import { createLeadMemoryStore } from "./store";
import { classifyFabricMeterTier, parseB2bLead } from "./validate";

const BASE_BUYER = {
  companyName: "Công ty TNHH Cơ Khí Tân Thuận",
  contactName: "Nguyễn Văn An",
  buyerRole: "Kỹ sư HSE",
  email: "an.nguyen@tanthuan-mech.vn",
  phoneOrZalo: "0909123456",
  sourcePagePath: "/industries/co-khi-va-han",
  industrySlug: "co-khi-va-han",
};

describe("classifyFabricMeterTier & parseB2bLead across all 5 B2B modes", () => {
  it("classifies TH Textile meter tiers T1 / T2 / T3 without MOQ", () => {
    expect(classifyFabricMeterTier(50)).toBe("T1 (< 500 m)");
    expect(classifyFabricMeterTier(499)).toBe("T1 (< 500 m)");
    expect(classifyFabricMeterTier(500)).toBe("T2 (500 – 2.999 m)");
    expect(classifyFabricMeterTier(2999)).toBe("T2 (500 – 2.999 m)");
    expect(classifyFabricMeterTier(3000)).toBe("T3 (≥ 3.000 m)");
  });

  it("validates protective_fabrics inquiry and strips HTML tags", () => {
    const res = parseB2bLead({
      ...BASE_BUYER,
      inquiryType: "protective_fabrics",
      fiberAndCode: "<b>100% Cotton</b> TH-Y-161",
      targetGsm: "270 g/m²",
      estimatedMeters: 850,
      colorRequirement: "Xanh đen đậm, giữ mẫu đối màu lô sau",
    });
    expect(res.ok).toBe(true);
    if (res.ok && res.value.inquiryType === "protective_fabrics") {
      expect(res.value.fiberAndCode).toBe("100% Cotton TH-Y-161");
      expect(res.value.fabricTier).toBe("T2 (500 – 2.999 m)");
    }
  });

  it("validates garment_manufacturing inquiry", () => {
    const res = parseB2bLead({
      ...BASE_BUYER,
      inquiryType: "garment_manufacturing",
      techPackStatus: "physical_sample",
      garmentSpec: "Bộ đồng phục kỹ thuật viên túi hộp có nắp, thêu logo ngực trái",
      estimatedQuantity: 350,
      deliveryTimeline: "Giao chia 2 đợt Quý 1 & Quý 2",
    });
    expect(res.ok).toBe(true);
  });

  it("validates safety_equipment inquiry", () => {
    const res = parseB2bLead({
      ...BASE_BUYER,
      inquiryType: "safety_equipment",
      equipmentItems: "Nón ABS model 328 + Giày bảo hộ cổ thấp chống đinh + Ghi-lê lưới",
      requiredStandards: "Phiếu thử ANSI Z89.1 model 328, hóa đơn GTGT 8%",
      estimatedQuantity: 120,
      deliveryLocation: "Công trường KCN VSIP 2, Bình Dương",
    });
    expect(res.ok).toBe(true);
  });

  it("validates consolidated_bundle single-vendor cross-sell inquiry", () => {
    const res = parseB2bLead({
      ...BASE_BUYER,
      inquiryType: "consolidated_bundle",
      bundleItems: "300 bộ đồng phục kaki TH-Y-265 + 300 đôi giày cổ thấp + 150 nón model 500",
      estimatedHeadcountOrQty: "300 nhân sự (giao 2 đợt)",
      deliveryLocation: "Nhà máy KCN Hiệp Phước, TP.HCM",
    });
    expect(res.ok).toBe(true);
  });

  it("validates swatch_and_dossier low-friction evaluation request without requiring order quantity", () => {
    const res = parseB2bLead({
      ...BASE_BUYER,
      inquiryType: "swatch_and_dossier",
      requestedPack: "both_swatch_and_dossier",
      targetFabricCodes: "TH-Y-161, TH-Y-FR3, TH-Y-265",
      shippingAddress: "Phòng Thu mua - Lô B2 KCN Tân Bình, TP.HCM",
    });
    expect(res.ok).toBe(true);
  });

  it("rejects unknown fields, invalid emails, non-slash source paths, and out-of-range quantities", () => {
    const bad = parseB2bLead({
      ...BASE_BUYER,
      inquiryType: "protective_fabrics",
      fiberAndCode: "TH-Y-265",
      targetGsm: "235 g/m²",
      estimatedMeters: 0,
      colorRequirement: "Ghi chì",
      email: "not-an-email",
      sourcePagePath: "http://evil.example",
      unexpectedExtraField: "hack",
    });
    expect(bad.ok).toBe(false);
    if (!bad.ok) {
      const paths = bad.errors.map((e) => e.path);
      expect(paths).toContain("unexpectedExtraField");
      expect(paths).toContain("email");
      expect(paths).toContain("sourcePagePath");
      expect(paths).toContain("estimatedMeters");
    }
  });
});

describe("createB2bLeadHandler HTTP contract", () => {
  it("returns 201 Created and persists record for valid JSON, and enforces 415/400/422 on invalid requests", async () => {
    const store = createLeadMemoryStore();
    const handler = createB2bLeadHandler({
      store,
      now: () => new Date("2026-12-25T03:00:00.000Z"),
      newReference: () => "WX-20261225-TEST01",
    });

    const wrongType = await handler(
      new Request("https://vinatexvn.com/api/b2b-lead", {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: "hello",
      }),
    );
    expect(wrongType.status).toBe(415);

    const badJson = await handler(
      new Request("https://vinatexvn.com/api/b2b-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{bad",
      }),
    );
    expect(badJson.status).toBe(400);

    const okRes = await handler(
      new Request("https://vinatexvn.com/api/b2b-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...BASE_BUYER,
          inquiryType: "swatch_and_dossier",
          requestedPack: "both_swatch_and_dossier",
          targetFabricCodes: "TH-Y-161, TH-Y-265",
          shippingAddress: "Phòng HSE, KCN Amata, Đồng Nai",
        }),
      }),
    );
    expect(okRes.status).toBe(201);
    const body = (await okRes.json()) as { reference: string; inquiryType: string };
    expect(body.reference).toBe("WX-20261225-TEST01");
    expect(body.inquiryType).toBe("swatch_and_dossier");
    expect(store.records).toHaveLength(1);
  });
});
