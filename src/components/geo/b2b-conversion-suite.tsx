"use client";

import type { B2bDivisionKey } from "@/data/geo-solutions";
import {
  classifyFabricMeterTier,
  type B2bLeadInquiryType,
  type SwatchRequestedPack,
  type TechPackStatus,
} from "@/lib/b2b-lead/validate";
import { useEffect, useMemo, useState, type FormEvent } from "react";

type RfqTabMode =
  | "protective_fabrics"
  | "garment_manufacturing"
  | "safety_equipment"
  | "consolidated_bundle";

interface SubmissionReceipt {
  readonly reference: string;
  readonly receivedAt: string;
  readonly inquiryType: B2bLeadInquiryType;
  readonly routingDesk: string;
  readonly fabricTier?: string;
  readonly note: string;
}

interface FieldErrorItem {
  readonly path: string;
  readonly message: string;
}

export interface B2bConversionSuiteProps {
  readonly defaultDivision: B2bDivisionKey;
  readonly sourcePagePath: string;
  readonly industrySlug?: string;
  readonly recommendedSwatchCodes: string;
  readonly suggestedBundleItems?: string;
  readonly swatchOfferCopy?: string;
}

const RFQ_TABS: readonly {
  readonly id: RfqTabMode;
  readonly code: string;
  readonly shortLabel: string;
  readonly deskHint: string;
}[] = [
  {
    id: "protective_fabrics",
    code: "MẢNG 01",
    shortLabel: "Vải Bảo Hộ (TH-)",
    deskHint:
      "Bán vải khổ danh nghĩa 1,5 m theo mét không áp MOQ — tự động phân bậc T1 (< 500 m), T2 (500 – 2.999 m), T3 (≥ 3.000 m), đối màu từng lô.",
  },
  {
    id: "garment_manufacturing",
    code: "MẢNG 02",
    shortLabel: "Gia Công May Mặc",
    deskHint:
      "Đặt may đồng phục & quần áo bảo hộ trực tiếp tại xưởng Quận 12 (tối thiểu 100 sản phẩm/đơn nội địa; kiểm 100% & dò kim Fe 1,2 mm).",
  },
  {
    id: "safety_equipment",
    code: "MẢNG 03",
    shortLabel: "Thiết Bị An Toàn",
    deskHint:
      "Báo giá giày bảo hộ cổ thấp, mũ bảo hộ, găng tay, áo mưa & áo phản quang WORKX® kèm đối chiếu hồ sơ thử nghiệm theo đúng model.",
  },
  {
    id: "consolidated_bundle",
    code: "GỘP 1 ĐẦU MỐI",
    shortLabel: "Gộp Vải / Áo + Thiết Bị",
    deskHint:
      "Đồng bộ cả vải / đồng phục bảo hộ lẫn giày, mũ, găng tay trên 01 bản báo giá gộp duy nhất và 01 bộ hóa đơn chứng từ GTGT.",
  },
];

const VALID_RFQ_MODES = new Set<string>([
  "protective_fabrics",
  "garment_manufacturing",
  "safety_equipment",
  "consolidated_bundle",
]);

export function B2bConversionSuite({
  defaultDivision,
  sourcePagePath,
  industrySlug,
  recommendedSwatchCodes,
  suggestedBundleItems = "",
  swatchOfferCopy,
}: B2bConversionSuiteProps) {
  const [activeTab, setActiveTab] = useState<RfqTabMode>(defaultDivision);
  const [pulseTarget, setPulseTarget] = useState<"rfq" | "swatch" | null>(null);

  // RFQ division-specific fields
  const [fiberAndCode, setFiberAndCode] = useState(recommendedSwatchCodes.split(",")[0]?.trim() ?? "");
  const [targetGsm, setTargetGsm] = useState("Định lượng danh nghĩa 235 g/m²");
  const [estimatedMetersInput, setEstimatedMetersInput] = useState("600");
  const [colorRequirement, setColorRequirement] = useState("");

  const [techPackStatus, setTechPackStatus] = useState<TechPackStatus>("workx_standard_pattern");
  const [garmentSpec, setGarmentSpec] = useState("");
  const [garmentQtyInput, setGarmentQtyInput] = useState("300");
  const [deliveryTimeline, setDeliveryTimeline] = useState("");

  const [equipmentItems, setEquipmentItems] = useState("");
  const [requiredStandards, setRequiredStandards] = useState("");
  const [equipmentQtyInput, setEquipmentQtyInput] = useState("300");
  const [deliveryLocation, setDeliveryLocation] = useState("");

  const [bundleItems, setBundleItems] = useState(suggestedBundleItems);
  const [estimatedHeadcountOrQty, setEstimatedHeadcountOrQty] = useState("");
  const [bundleDeliveryLocation, setBundleDeliveryLocation] = useState("");

  // Shared RFQ buyer contact fields
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [buyerRole, setBuyerRole] = useState("Phòng Thu mua / HSE");
  const [email, setEmail] = useState("");
  const [phoneOrZalo, setPhoneOrZalo] = useState("");
  const [notes, setNotes] = useState("");

  const [rfqSubmitting, setRfqSubmitting] = useState(false);
  const [rfqError, setRfqError] = useState<string | null>(null);
  const [rfqFieldErrors, setRfqFieldErrors] = useState<readonly FieldErrorItem[]>([]);
  const [rfqReceipt, setRfqReceipt] = useState<SubmissionReceipt | null>(null);

  // Supplier Evaluation Buffer (Swatch Card + Capability Dossier) state
  const [requestedPack, setRequestedPack] =
    useState<SwatchRequestedPack>("both_swatch_and_dossier");
  const [targetFabricCodes, setTargetFabricCodes] = useState(recommendedSwatchCodes);
  const [evalCompany, setEvalCompany] = useState("");
  const [evalContact, setEvalContact] = useState("");
  const [evalRole, setEvalRole] = useState("Kỹ sư HSE / Đánh giá NCC");
  const [evalEmail, setEvalEmail] = useState("");
  const [evalPhone, setEvalPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");

  const [evalSubmitting, setEvalSubmitting] = useState(false);
  const [evalError, setEvalError] = useState<string | null>(null);
  const [evalFieldErrors, setEvalFieldErrors] = useState<readonly FieldErrorItem[]>([]);
  const [evalReceipt, setEvalReceipt] = useState<SubmissionReceipt | null>(null);

  // Listen for clicks on contextual [data-b2b-mode] triggers placed under each GEO FAQ block & Cross-sell bridge
  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const trigger = target.closest("[data-b2b-mode]");
      if (!trigger) return;

      const mode = trigger.getAttribute("data-b2b-mode");
      if (!mode) return;

      if (mode === "swatch_and_dossier") {
        event.preventDefault();
        setPulseTarget("swatch");
        const el = document.getElementById("swatch-dossier-buffer");
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      if (VALID_RFQ_MODES.has(mode)) {
        event.preventDefault();
        setActiveTab(mode as RfqTabMode);
        setRfqReceipt(null);
        setRfqError(null);
        setRfqFieldErrors([]);
        setPulseTarget("rfq");
        const el = document.getElementById("b2b-conversion-desk");
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  useEffect(() => {
    if (!pulseTarget) return;
    const timer = window.setTimeout(() => setPulseTarget(null), 1600);
    return () => window.clearTimeout(timer);
  }, [pulseTarget]);

  const parsedMeters = useMemo(() => {
    const num = Number.parseInt(estimatedMetersInput.trim(), 10);
    return Number.isFinite(num) && num > 0 ? num : null;
  }, [estimatedMetersInput]);

  const liveFabricTier = useMemo(() => {
    if (parsedMeters === null) return "Nhập số mét để phân bậc T1 / T2 / T3";
    return classifyFabricMeterTier(parsedMeters);
  }, [parsedMeters]);

  const activeTabMeta = RFQ_TABS.find((t) => t.id === activeTab) ?? RFQ_TABS[0]!;

  async function handleRfqSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRfqSubmitting(true);
    setRfqError(null);
    setRfqFieldErrors([]);

    const commonPayload: Record<string, unknown> = {
      inquiryType: activeTab,
      companyName: companyName.trim(),
      contactName: contactName.trim(),
      ...(buyerRole.trim() !== "" && { buyerRole: buyerRole.trim() }),
      email: email.trim(),
      phoneOrZalo: phoneOrZalo.trim(),
      sourcePagePath,
      ...(industrySlug && { industrySlug }),
      ...(notes.trim() !== "" && { notes: notes.trim() }),
    };

    let payload: Record<string, unknown> = commonPayload;

    if (activeTab === "protective_fabrics") {
      payload = {
        ...commonPayload,
        fiberAndCode: fiberAndCode.trim(),
        targetGsm: targetGsm.trim(),
        estimatedMeters: Number.parseInt(estimatedMetersInput.trim(), 10),
        colorRequirement: colorRequirement.trim(),
      };
    } else if (activeTab === "garment_manufacturing") {
      payload = {
        ...commonPayload,
        techPackStatus,
        garmentSpec: garmentSpec.trim(),
        estimatedQuantity: Number.parseInt(garmentQtyInput.trim(), 10),
        deliveryTimeline: deliveryTimeline.trim(),
      };
    } else if (activeTab === "safety_equipment") {
      payload = {
        ...commonPayload,
        equipmentItems: equipmentItems.trim(),
        requiredStandards: requiredStandards.trim(),
        estimatedQuantity: Number.parseInt(equipmentQtyInput.trim(), 10),
        deliveryLocation: deliveryLocation.trim(),
      };
    } else {
      payload = {
        ...commonPayload,
        bundleItems: bundleItems.trim(),
        estimatedHeadcountOrQty: estimatedHeadcountOrQty.trim(),
        deliveryLocation: bundleDeliveryLocation.trim(),
      };
    }

    try {
      const response = await fetch("/api/b2b-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await response.json()) as Partial<SubmissionReceipt> & {
        readonly error?: string;
        readonly errors?: readonly FieldErrorItem[];
      };

      if (!response.ok || !json.reference) {
        setRfqError(json.error ?? "Vui lòng kiểm tra lại các trường thông tin.");
        setRfqFieldErrors(json.errors ?? []);
      } else {
        setRfqReceipt(json as SubmissionReceipt);
      }
    } catch {
      setRfqError(
        "Lỗi kết nối mạng khi gửi yêu cầu báo giá. Vui lòng thử lại hoặc liên hệ trực tiếp ĐT/Zalo 0919 733 663.",
      );
    } finally {
      setRfqSubmitting(false);
    }
  }

  async function handleEvalSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setEvalSubmitting(true);
    setEvalError(null);
    setEvalFieldErrors([]);

    const payload: Record<string, unknown> = {
      inquiryType: "swatch_and_dossier",
      requestedPack,
      ...(targetFabricCodes.trim() !== "" && { targetFabricCodes: targetFabricCodes.trim() }),
      shippingAddress: shippingAddress.trim(),
      companyName: evalCompany.trim(),
      contactName: evalContact.trim(),
      ...(evalRole.trim() !== "" && { buyerRole: evalRole.trim() }),
      email: evalEmail.trim(),
      phoneOrZalo: evalPhone.trim(),
      sourcePagePath,
      ...(industrySlug && { industrySlug }),
    };

    try {
      const response = await fetch("/api/b2b-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await response.json()) as Partial<SubmissionReceipt> & {
        readonly error?: string;
        readonly errors?: readonly FieldErrorItem[];
      };

      if (!response.ok || !json.reference) {
        setEvalError(json.error ?? "Vui lòng kiểm tra lại thông tin nhận mẫu.");
        setEvalFieldErrors(json.errors ?? []);
      } else {
        setEvalReceipt(json as SubmissionReceipt);
      }
    } catch {
      setEvalError(
        "Lỗi kết nối mạng khi đăng ký bộ mẫu. Vui lòng thử lại hoặc liên hệ ĐT/Zalo 0919 733 663.",
      );
    } finally {
      setEvalSubmitting(false);
    }
  }

  const fieldErrorMap = (items: readonly FieldErrorItem[]) => {
    const map = new Map<string, string>();
    for (const err of items) {
      if (!map.has(err.path)) map.set(err.path, err.message);
    }
    return map;
  };

  const rfqErrByPath = fieldErrorMap(rfqFieldErrors);
  const evalErrByPath = fieldErrorMap(evalFieldErrors);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* ===================================================================== */}
      {/* LEFT PANEL: DIVISION-SEPARATED B2B RFQ DESK                           */}
      {/* ===================================================================== */}
      <section
        id="b2b-conversion-desk"
        aria-labelledby="b2b-rfq-desk-heading"
        className={`scroll-mt-28 overflow-hidden rounded-xl border bg-white shadow-sm transition lg:col-span-7 ${
          pulseTarget === "rfq"
            ? "border-[#FF5500] ring-2 ring-[#FF5500]/30"
            : "border-zinc-300"
        }`}
      >
        <div className="border-b border-zinc-800 bg-[#0B0D11] px-4 py-4 text-white sm:px-6">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#FF5500]">
            BÀN TIẾP NHẬN BÁO GIÁ B2B TÁCH THEO ĐÚNG MẢNG · PHẢN HỒI TRONG 24H LÀM VIỆC
          </p>
          <h2 id="b2b-rfq-desk-heading" className="mt-1 text-lg font-black tracking-tight sm:text-xl">
            Yêu Cầu Báo Giá Kỹ Thuật (RFQ) Theo Mảng Đang Tra Cứu
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-zinc-300">
            Chọn đúng mảng để điền đúng thông số chuyên ngành — không ép điền trường thừa của mảng khác.
          </p>
        </div>

        {/* 4 Mode Tabs */}
        <div
          role="tablist"
          aria-label="Chọn mảng yêu cầu báo giá B2B"
          className="grid grid-cols-2 border-b border-zinc-200 bg-zinc-100 sm:grid-cols-4"
        >
          {RFQ_TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActiveTab(tab.id);
                  setRfqReceipt(null);
                  setRfqError(null);
                  setRfqFieldErrors([]);
                }}
                className={`flex flex-col items-start border-r border-b border-zinc-200 px-3 py-2.5 text-left transition last:border-r-0 ${
                  selected
                    ? "border-b-2 border-b-[#FF5500] bg-white text-zinc-950"
                    : "bg-zinc-100/80 text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                }`}
              >
                <span
                  className={`font-mono text-[10px] font-extrabold uppercase tracking-wider ${
                    selected ? "text-[#FF5500]" : "text-zinc-500"
                  }`}
                >
                  {tab.code}
                </span>
                <span className="mt-0.5 text-xs font-extrabold leading-snug">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="p-4 sm:p-6">
          <div className="mb-4 rounded-lg border border-zinc-200 bg-[#F7F8FA] px-3.5 py-2.5 text-xs leading-relaxed text-zinc-700">
            {activeTabMeta.deskHint}
          </div>

          {rfqReceipt ? (
            <div
              role="status"
              data-testid="b2b-rfq-receipt"
              className="space-y-3 rounded-xl border border-emerald-300 bg-emerald-50/70 p-4 text-zinc-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded bg-emerald-700 px-2.5 py-1 font-mono text-xs font-extrabold text-white">
                  MÃ HỒ SƠ: {rfqReceipt.reference}
                </span>
                <span className="font-mono text-[11px] font-semibold text-emerald-900">
                  {new Date(rfqReceipt.receivedAt).toLocaleString("vi-VN")}
                </span>
              </div>
              <p className="text-sm font-black text-zinc-950">{rfqReceipt.routingDesk}</p>
              {rfqReceipt.fabricTier && (
                <p className="font-mono text-xs font-bold text-zinc-800">
                  Khung sản lượng vải áp dụng: {rfqReceipt.fabricTier}
                </p>
              )}
              <p className="text-xs leading-relaxed text-zinc-700">{rfqReceipt.note}</p>
              <button
                type="button"
                onClick={() => setRfqReceipt(null)}
                className="rounded border border-zinc-800 bg-white px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-zinc-900 transition hover:bg-zinc-900 hover:text-white"
              >
                Gửi yêu cầu báo giá khác
              </button>
            </div>
          ) : (
            <form onSubmit={handleRfqSubmit} className="space-y-4" noValidate>
              {/* Mode 1: Protective Fabrics */}
              {activeTab === "protective_fabrics" && (
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="rfq-fiber-code"
                      className="block text-xs font-extrabold text-zinc-900"
                    >
                      Thành phần sợi hoặc Mã vải hệ thống TH- *
                    </label>
                    <input
                      id="rfq-fiber-code"
                      name="fiberAndCode"
                      type="text"
                      required
                      value={fiberAndCode}
                      onChange={(e) => setFiberAndCode(e.target.value)}
                      placeholder="VD: Kaki T/C 80/20 (TH-Y-266), 100% Cotton (TH-Y-161), Vải ESD..."
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("fiberAndCode") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("fiberAndCode")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="rfq-gsm" className="block text-xs font-extrabold text-zinc-900">
                      Định lượng yêu cầu (g/m²) *
                    </label>
                    <input
                      id="rfq-gsm"
                      name="targetGsm"
                      type="text"
                      required
                      value={targetGsm}
                      onChange={(e) => setTargetGsm(e.target.value)}
                      placeholder="VD: 235 g/m², 270 g/m², 330 g/m²"
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("targetGsm") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("targetGsm")}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <label
                        htmlFor="rfq-meters"
                        className="block text-xs font-extrabold text-zinc-900"
                      >
                        Số mét dự kiến (m) *
                      </label>
                      <span className="rounded bg-zinc-900 px-2 py-0.5 font-mono text-[10px] font-bold text-orange-300">
                        {liveFabricTier}
                      </span>
                    </div>
                    <input
                      id="rfq-meters"
                      name="estimatedMeters"
                      type="number"
                      min={1}
                      step={1}
                      required
                      value={estimatedMetersInput}
                      onChange={(e) => setEstimatedMetersInput(e.target.value)}
                      placeholder="VD: 600"
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("estimatedMeters") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("estimatedMeters")}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="rfq-color"
                      className="block text-xs font-extrabold text-zinc-900"
                    >
                      Màu sắc & yêu cầu giữ lô / đối màu *
                    </label>
                    <input
                      id="rfq-color"
                      name="colorRequirement"
                      type="text"
                      required
                      value={colorRequirement}
                      onChange={(e) => setColorRequirement(e.target.value)}
                      placeholder="VD: Xanh đen chì + Ghi sáng, cần giữ cùng lô nhuộm cho 2 đợt cắt"
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("colorRequirement") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("colorRequirement")}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Mode 2: Garment Manufacturing */}
              {activeTab === "garment_manufacturing" && (
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="rfq-techpack-status"
                      className="block text-xs font-extrabold text-zinc-900"
                    >
                      Tình trạng mẫu / Tài liệu kỹ thuật *
                    </label>
                    <select
                      id="rfq-techpack-status"
                      name="techPackStatus"
                      value={techPackStatus}
                      onChange={(e) => setTechPackStatus(e.target.value as TechPackStatus)}
                      className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    >
                      <option value="workx_standard_pattern">
                        Chọn từ phom kỹ thuật WORKX® có sẵn (chỉnh màu thương hiệu &amp; thêu/in logo)
                      </option>
                      <option value="tech_pack_cad">
                        Đã có bộ Tech Pack / Bảng thông số / Rập CAD riêng
                      </option>
                      <option value="physical_sample">
                        Có mẫu quần áo thực tế gửi về xưởng Quận 12 để đo sao rập
                      </option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="rfq-garment-spec"
                      className="block text-xs font-extrabold text-zinc-900"
                    >
                      Chủng loại trang phục &amp; quy cách kỹ thuật *
                    </label>
                    <input
                      id="rfq-garment-spec"
                      name="garmentSpec"
                      type="text"
                      required
                      value={garmentSpec}
                      onChange={(e) => setGarmentSpec(e.target.value)}
                      placeholder="VD: Bộ kỹ thuật 2 mảnh dài tay nẹp che khóa, phối phản quang 50 mm, thêu logo ngực + lưng"
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("garmentSpec") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("garmentSpec")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-garment-qty"
                      className="block text-xs font-extrabold text-zinc-900"
                    >
                      Số lượng dự kiến (bộ / chiếc) *
                    </label>
                    <input
                      id="rfq-garment-qty"
                      name="estimatedQuantity"
                      type="number"
                      min={1}
                      step={1}
                      required
                      value={garmentQtyInput}
                      onChange={(e) => setGarmentQtyInput(e.target.value)}
                      placeholder="VD: 300"
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("estimatedQuantity") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("estimatedQuantity")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-garment-timeline"
                      className="block text-xs font-extrabold text-zinc-900"
                    >
                      Lịch giao hàng / kế hoạch chia đợt *
                    </label>
                    <input
                      id="rfq-garment-timeline"
                      name="deliveryTimeline"
                      type="text"
                      required
                      value={deliveryTimeline}
                      onChange={(e) => setDeliveryTimeline(e.target.value)}
                      placeholder="VD: Cần nhận đợt 1 trong 3 tuần, đợt 2 sau 30 ngày"
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("deliveryTimeline") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("deliveryTimeline")}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Mode 3: Safety Equipment */}
              {activeTab === "safety_equipment" && (
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="rfq-equip-items"
                      className="block text-xs font-extrabold text-zinc-900"
                    >
                      Mã hàng hoặc nhóm thiết bị an toàn cần báo giá *
                    </label>
                    <input
                      id="rfq-equip-items"
                      name="equipmentItems"
                      type="text"
                      required
                      value={equipmentItems}
                      onChange={(e) => setEquipmentItems(e.target.value)}
                      placeholder="VD: Giày bảo hộ cổ thấp WX-PPE-FW01 / WX-PPE-FW02, Nón bảo hộ WX-PPE-HH01 (ABS) / WX-PPE-HH02 (HDPE), Ghi-lê WX-PPE-HV01..."
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("equipmentItems") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("equipmentItems")}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="rfq-equip-std"
                      className="block text-xs font-extrabold text-zinc-900"
                    >
                      Tiêu chuẩn kỹ thuật / Hồ sơ nghiệm thu cần đáp ứng *
                    </label>
                    <input
                      id="rfq-equip-std"
                      name="requiredStandards"
                      type="text"
                      required
                      value={requiredStandards}
                      onChange={(e) => setRequiredStandards(e.target.value)}
                      placeholder="VD: EN 397 (nón WX-PPE-HH02), ANSI Z89.1 (nón WX-PPE-HH01), hồ sơ QCVN / JIS / xuất khẩu FOB..."
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("requiredStandards") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("requiredStandards")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-equip-qty"
                      className="block text-xs font-extrabold text-zinc-900"
                    >
                      Số lượng dự kiến (đôi / chiếc) *
                    </label>
                    <input
                      id="rfq-equip-qty"
                      name="estimatedQuantity"
                      type="number"
                      min={1}
                      step={1}
                      required
                      value={equipmentQtyInput}
                      onChange={(e) => setEquipmentQtyInput(e.target.value)}
                      placeholder="VD: 300"
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("estimatedQuantity") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("estimatedQuantity")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-equip-loc"
                      className="block text-xs font-extrabold text-zinc-900"
                    >
                      Điểm giao hàng (KCN / Công trường / Cảng) *
                    </label>
                    <input
                      id="rfq-equip-loc"
                      name="deliveryLocation"
                      type="text"
                      required
                      value={deliveryLocation}
                      onChange={(e) => setDeliveryLocation(e.target.value)}
                      placeholder="VD: KCN VSIP Bình Dương / KCN Hiệp Phước TP.HCM"
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("deliveryLocation") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("deliveryLocation")}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Mode 4: Consolidated Cross-Sell Bundle */}
              {activeTab === "consolidated_bundle" && (
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="rfq-bundle-items"
                      className="block text-xs font-extrabold text-zinc-900"
                    >
                      Danh sách hạng mục cần gộp trên 01 đầu mối chứng từ *
                    </label>
                    <textarea
                      id="rfq-bundle-items"
                      name="bundleItems"
                      rows={2}
                      required
                      value={bundleItems}
                      onChange={(e) => setBundleItems(e.target.value)}
                      placeholder="VD: 400 bộ đồng phục kaki bảo hộ + 200 đôi giày bảo hộ cổ thấp + 150 mũ bảo hộ in logo"
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("bundleItems") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("bundleItems")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-bundle-qty"
                      className="block text-xs font-extrabold text-zinc-900"
                    >
                      Quy mô quân số / Số lượng tổng thể *
                    </label>
                    <input
                      id="rfq-bundle-qty"
                      name="estimatedHeadcountOrQty"
                      type="text"
                      required
                      value={estimatedHeadcountOrQty}
                      onChange={(e) => setEstimatedHeadcountOrQty(e.target.value)}
                      placeholder="VD: 250 công nhân (2 bộ/người + 1 đôi giày)"
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("estimatedHeadcountOrQty") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("estimatedHeadcountOrQty")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-bundle-loc"
                      className="block text-xs font-extrabold text-zinc-900"
                    >
                      Điểm giao nhận &amp; chia đợt *
                    </label>
                    <input
                      id="rfq-bundle-loc"
                      name="deliveryLocation"
                      type="text"
                      required
                      value={bundleDeliveryLocation}
                      onChange={(e) => setBundleDeliveryLocation(e.target.value)}
                      placeholder="VD: Nhà máy Đồng Nai — giao gộp 1 lần kèm hóa đơn GTGT"
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("deliveryLocation") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("deliveryLocation")}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Shared B2B Buyer Credentials */}
              <div className="border-t border-zinc-200 pt-3.5">
                <p className="mb-2.5 font-mono text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">
                  THÔNG TIN DOANH NGHIỆP &amp; ĐẦU MỐI NHẬN BÁO GIÁ
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rfq-company"
                      className="block text-xs font-bold text-zinc-800"
                    >
                      Tên Công ty / Nhà máy *
                    </label>
                    <input
                      id="rfq-company"
                      name="companyName"
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Công ty / Nhà máy..."
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("companyName") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("companyName")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-contact"
                      className="block text-xs font-bold text-zinc-800"
                    >
                      Người liên hệ &amp; Bộ phận *
                    </label>
                    <div className="mt-1 grid grid-cols-5 gap-1.5">
                      <input
                        id="rfq-contact"
                        name="contactName"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Họ tên"
                        className="col-span-3 rounded-lg border border-zinc-300 px-2.5 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                      />
                      <input
                        name="buyerRole"
                        type="text"
                        aria-label="Bộ phận công tác"
                        value={buyerRole}
                        onChange={(e) => setBuyerRole(e.target.value)}
                        placeholder="Thu mua / HSE"
                        className="col-span-2 rounded-lg border border-zinc-300 px-2.5 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                      />
                    </div>
                    {rfqErrByPath.get("contactName") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("contactName")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="rfq-email" className="block text-xs font-bold text-zinc-800">
                      Email nhận báo giá *
                    </label>
                    <input
                      id="rfq-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="purchasing@company.com"
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("email") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("email")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="rfq-phone" className="block text-xs font-bold text-zinc-800">
                      Điện thoại / Zalo *
                    </label>
                    <input
                      id="rfq-phone"
                      name="phoneOrZalo"
                      type="tel"
                      required
                      value={phoneOrZalo}
                      onChange={(e) => setPhoneOrZalo(e.target.value)}
                      placeholder="09xx xxx xxx"
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                    {rfqErrByPath.get("phoneOrZalo") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {rfqErrByPath.get("phoneOrZalo")}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="rfq-notes" className="block text-xs font-bold text-zinc-800">
                      Ghi chú thêm (in/thêu logo, đóng gói theo phòng ban, xuất khẩu FOB/CIF/DDP...)
                    </label>
                    <input
                      id="rfq-notes"
                      name="notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tùy chọn: yêu cầu may mẫu duyệt QA, chứng từ lô hàng..."
                      className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-900 focus:border-[#FF5500] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {rfqError && (
                <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                  {rfqError}
                </p>
              )}

              <button
                type="submit"
                disabled={rfqSubmitting}
                className="w-full rounded-lg bg-[#FF5500] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition hover:bg-orange-600 disabled:opacity-60"
              >
                {rfqSubmitting
                  ? "Đang ghi nhận yêu cầu báo giá..."
                  : `Gửi Yêu Cầu Báo Giá (${activeTabMeta.shortLabel}) →`}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* RIGHT PANEL: LOW-FRICTION SUPPLIER EVALUATION BUFFER (SWATCH/DOSSIER) */}
      {/* ===================================================================== */}
      <aside
        id="swatch-dossier-buffer"
        aria-labelledby="swatch-dossier-heading"
        className={`scroll-mt-28 flex flex-col justify-between overflow-hidden rounded-xl border bg-[#F8F9FB] shadow-sm transition lg:col-span-5 ${
          pulseTarget === "swatch"
            ? "border-[#FF5500] ring-2 ring-[#FF5500]/30"
            : "border-zinc-300"
        }`}
      >
        <div>
          <div className="border-b border-zinc-200 bg-zinc-900 px-4 py-4 text-white sm:px-5">
            <span className="inline-block rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-widest text-emerald-300">
              BƯỚC ĐỆM ĐÁNH GIÁ NCC · CHƯA CẦN CHỐT SỐ LƯỢNG
            </span>
            <h3 id="swatch-dossier-heading" className="mt-1.5 text-base font-black leading-snug sm:text-lg">
              Đăng Ký Thẻ Mẫu Vải Thiệu Hưng Textile &amp; Hồ Sơ Năng Lực VTGS – WORKX®
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-zinc-300">
              {swatchOfferCopy ??
                "Dành cho Phòng Thu mua & Kỹ sư HSE đang ở bước thẩm định nhà cung cấp: nhận bộ thẻ mẫu vải thực tế kèm bảng thông số đã kiểm duyệt và Hồ sơ năng lực nhà máy Quận 12 trước khi lập đơn hàng."}
            </p>
          </div>

          <div className="p-4 sm:p-5">
            {evalReceipt ? (
              <div
                role="status"
                data-testid="b2b-swatch-receipt"
                className="space-y-3 rounded-xl border border-emerald-300 bg-white p-4 text-zinc-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded bg-emerald-700 px-2.5 py-1 font-mono text-xs font-extrabold text-white">
                    MÃ ĐĂNG KÝ MẪU: {evalReceipt.reference}
                  </span>
                </div>
                <p className="text-sm font-black text-zinc-950">{evalReceipt.routingDesk}</p>
                <p className="text-xs leading-relaxed text-zinc-700">{evalReceipt.note}</p>
                <button
                  type="button"
                  onClick={() => setEvalReceipt(null)}
                  className="rounded border border-zinc-800 bg-zinc-50 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-zinc-900 transition hover:bg-zinc-900 hover:text-white"
                >
                  Đăng ký thêm bộ mẫu khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleEvalSubmit} className="space-y-3" noValidate>
                <div>
                  <label
                    htmlFor="eval-pack"
                    className="block text-xs font-extrabold text-zinc-900"
                  >
                    Bộ tài liệu thẩm định cần nhận *
                  </label>
                  <select
                    id="eval-pack"
                    name="requestedPack"
                    value={requestedPack}
                    onChange={(e) => setRequestedPack(e.target.value as SwatchRequestedPack)}
                    className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-zinc-900 focus:outline-none"
                  >
                    <option value="both_swatch_and_dossier">
                      Trọn bộ Thẻ mẫu vải TH- + Hồ sơ năng lực VTGS – WORKX®
                    </option>
                    <option value="swatch_card_th">
                      Thẻ mẫu vải Thiệu Hưng Textile (TH-) kèm bảng thông số kiểm duyệt
                    </option>
                    <option value="capability_dossier_vtgs_workx">
                      Hồ sơ năng lực xưởng Quận 12 &amp; danh mục chứng từ VTGS – WORKX®
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="eval-codes"
                    className="block text-xs font-extrabold text-zinc-900"
                  >
                    Nhóm mã vải / thông số muốn đối chiếu thực tế
                  </label>
                  <input
                    id="eval-codes"
                    name="targetFabricCodes"
                    type="text"
                    value={targetFabricCodes}
                    onChange={(e) => setTargetFabricCodes(e.target.value)}
                    placeholder="VD: TH-Y-266 (235 g/m²), TH-Y-161 (100% Cotton), TH-ESD-01..."
                    className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-zinc-900 focus:outline-none"
                  />
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="eval-company"
                      className="block text-xs font-bold text-zinc-800"
                    >
                      Đơn vị / Nhà máy *
                    </label>
                    <input
                      id="eval-company"
                      name="companyName"
                      type="text"
                      required
                      value={evalCompany}
                      onChange={(e) => setEvalCompany(e.target.value)}
                      placeholder="Tên doanh nghiệp"
                      className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-zinc-900 focus:outline-none"
                    />
                    {evalErrByPath.get("companyName") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {evalErrByPath.get("companyName")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="eval-contact"
                      className="block text-xs font-bold text-zinc-800"
                    >
                      Người nhận &amp; Chức danh *
                    </label>
                    <input
                      id="eval-contact"
                      name="contactName"
                      type="text"
                      required
                      value={evalContact}
                      onChange={(e) => setEvalContact(e.target.value)}
                      placeholder="Họ tên (Thu mua / HSE)"
                      className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-zinc-900 focus:outline-none"
                    />
                    {evalErrByPath.get("contactName") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {evalErrByPath.get("contactName")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="eval-email" className="block text-xs font-bold text-zinc-800">
                      Email nhận hồ sơ PDF *
                    </label>
                    <input
                      id="eval-email"
                      name="email"
                      type="email"
                      required
                      value={evalEmail}
                      onChange={(e) => setEvalEmail(e.target.value)}
                      placeholder="hse@factory.com"
                      className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-zinc-900 focus:outline-none"
                    />
                    {evalErrByPath.get("email") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {evalErrByPath.get("email")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="eval-phone" className="block text-xs font-bold text-zinc-800">
                      ĐT / Zalo giao phát mẫu *
                    </label>
                    <input
                      id="eval-phone"
                      name="phoneOrZalo"
                      type="tel"
                      required
                      value={evalPhone}
                      onChange={(e) => setEvalPhone(e.target.value)}
                      placeholder="09xx xxx xxx"
                      className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-zinc-900 focus:outline-none"
                    />
                    {evalErrByPath.get("phoneOrZalo") && (
                      <p className="mt-1 text-[11px] font-semibold text-red-600">
                        {evalErrByPath.get("phoneOrZalo")}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="eval-address" className="block text-xs font-bold text-zinc-800">
                    Địa chỉ nhận thẻ mẫu vải chuyển phát *
                  </label>
                  <input
                    id="eval-address"
                    name="shippingAddress"
                    type="text"
                    required
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Phòng Thu mua / HSE, KCN..., Tỉnh/Thành phố"
                    className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-zinc-900 focus:outline-none"
                  />
                  {evalErrByPath.get("shippingAddress") && (
                    <p className="mt-1 text-[11px] font-semibold text-red-600">
                      {evalErrByPath.get("shippingAddress")}
                    </p>
                  )}
                </div>

                <input
                  type="hidden"
                  name="buyerRole"
                  value={evalRole}
                  onChange={(e) => setEvalRole(e.target.value)}
                />

                {evalError && (
                  <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                    {evalError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={evalSubmitting}
                  className="w-full rounded-lg border-2 border-zinc-950 bg-zinc-950 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:border-[#FF5500] hover:bg-[#FF5500] disabled:opacity-60"
                >
                  {evalSubmitting
                    ? "Đang đăng ký bộ mẫu..."
                    : "Nhận Thẻ Mẫu Vải & Hồ Sơ Năng Lực →"}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-zinc-200 bg-white px-4 py-3 font-mono text-[11px] text-zinc-600 sm:px-5">
          Trực tiếp từ xưởng Quận 12: 1622/1A3 Đỗ Mười, KP 22, P. An Phú Đông · Zalo B2B: 0919 733 663
        </div>
      </aside>
    </div>
  );
}
