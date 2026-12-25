import {
  CATEGORY_META,
  formatStandardFull,
} from "@/components/format";
import {
  BreadcrumbJsonLd,
  CatalogueItemListJsonLd,
  FaqPageJsonLd,
  VerifiedNapOrganizationJsonLd,
  type BreadcrumbItem,
} from "@/components/product-json-ld";
import {
  B2B_DIVISION_PAGES,
  GEO_QUESTION_GROUP_LABELS,
  INDUSTRY_GEO_PAGES,
  VERIFIED_COMPANY_NAP,
  type B2bDivisionKey,
  type DivisionGeoPage,
  type IndustryGeoPage,
} from "@/data/geo-solutions";
import { findSku, type PpeSku } from "@/data/ppe-schema";
import Link from "next/link";
import { B2bConversionSuite } from "./b2b-conversion-suite";

export type GeoTechnicalPageProps =
  | {
      readonly kind: "industry";
      readonly entry: IndustryGeoPage;
      readonly breadcrumbs: readonly BreadcrumbItem[];
      readonly pagePath: string;
    }
  | {
      readonly kind: "division";
      readonly entry: DivisionGeoPage;
      readonly breadcrumbs: readonly BreadcrumbItem[];
      readonly pagePath: string;
    };

const DIVISION_CTA_COPY: Record<
  B2bDivisionKey,
  { readonly badge: string; readonly buttonLabel: string; readonly fieldsHint: string }
> = {
  protective_fabrics: {
    badge: "Mảng Vải Bảo Hộ · TH Textile",
    buttonLabel: "Báo giá Vải theo mét (Sợi · g/m² · Số mét · Màu) →",
    fieldsHint: "Form hỏi đúng: Thành phần sợi/Mã TH-, Định lượng g/m², Số mét (T1/T2/T3) & Màu lô.",
  },
  garment_manufacturing: {
    badge: "Mảng Gia Công May Mặc · VTGS × WORKX®",
    buttonLabel: "Báo giá Đặt may (Mẫu/Rập · Số lượng · Lịch giao) →",
    fieldsHint: "Form hỏi đúng: Mẫu/Tài liệu kỹ thuật, Quy cách may/logo, Số lượng & Lịch chia đợt.",
  },
  safety_equipment: {
    badge: "Mảng Thiết Bị An Toàn · WORKX®",
    buttonLabel: "Báo giá Thiết bị BHLĐ (Mã hàng · Tiêu chuẩn · Điểm giao) →",
    fieldsHint: "Form hỏi đúng: Mã thiết bị, Tiêu chuẩn/Hồ sơ nghiệm thu, Số lượng & Điểm giao.",
  },
};

export function resolveRelatedProducts(skus: readonly string[]): PpeSku[] {
  const list: PpeSku[] = [];
  const seen = new Set<string>();
  for (const code of skus) {
    if (seen.has(code)) continue;
    const found = findSku(code);
    if (found) {
      seen.add(code);
      list.push(found);
    }
  }
  return list;
}

/**
 * Pure Server Component rendering Verified GEO Technical Dossiers directly in initial SSR HTML:
 * 1. Direct 2–3 sentence citation answer right at the top of the page.
 * 2. Semantic HTML `<table>` with explicit units (g/m², m, mm, %, months).
 * 3. Honest Application Conditions & Technical Scope Boundaries.
 * 4. All 4 GEO FAQ Question & Answer clusters rendered fully open in HTML (never hidden behind click-only JS).
 * 5. Immediate division-matched B2B RFQ conversion suite + Swatch/Capability Dossier evaluation buffer.
 * 6. Soft single-vendor cross-sell bridge at the bottom of every Industry Risk page.
 * 7. 100% parity between visible HTML text and JSON-LD (Organization, BreadcrumbList, FAQPage, Product ItemList).
 */
export function GeoTechnicalPage(props: GeoTechnicalPageProps) {
  const { kind, entry, breadcrumbs, pagePath } = props;
  const relatedProducts = resolveRelatedProducts(entry.relatedSkus);

  const defaultDivision: B2bDivisionKey =
    kind === "industry" ? entry.primaryDivision : entry.key;

  const recommendedSwatchCodes =
    kind === "industry"
      ? entry.recommendedSwatchCodes
      : "TH-Y-266 (Kaki T/C 235 g/m²), TH-Y-161 (100% Cotton 270 g/m²), TH-ESD-01, TH-Y-FR3 (330 g/m²)";

  const suggestedBundleItems =
    kind === "industry" ? entry.crossSellBridge.suggestedBundleItems : "";

  const swatchOfferCopy =
    kind === "division" ? entry.swatchAndDossierOffer : undefined;

  const itemListName =
    kind === "industry"
      ? `${entry.sectorName} — Danh mục Mã Sản Phẩm WORKX® × VINATEX VN (VTGS)`
      : `${entry.shortLabel} — Danh mục Mã Sản Phẩm WORKX® × VINATEX VN (VTGS)`;

  return (
    <main className="bg-[#F3F4F6] pb-16">
      {/* Structured Data (100% matched to visible HTML text below) */}
      <VerifiedNapOrganizationJsonLd />
      <BreadcrumbJsonLd items={breadcrumbs} />
      <FaqPageJsonLd faqs={entry.geoFaqs} pagePath={pagePath} />
      {relatedProducts.length > 0 && (
        <CatalogueItemListJsonLd catalogue={relatedProducts} name={itemListName} />
      )}

      {/* =================================================================== */}
      {/* HERO & VERIFIED LEGAL ENTITY NAP BAR                                */}
      {/* =================================================================== */}
      <header className="border-b-4 border-[#FF5500] bg-[#0B0D11] text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-zinc-400">
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.path} className="inline-flex items-center gap-1.5">
                    {index > 0 && <span aria-hidden="true">/</span>}
                    {isLast ? (
                      <span className="font-bold text-orange-300">{crumb.name}</span>
                    ) : (
                      <Link href={crumb.path} className="transition hover:text-white">
                        {crumb.name}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#FF5500] px-2.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-white">
              {kind === "industry"
                ? `${entry.code} · NHÓM ƯU TIÊN ${entry.priorityTier}`
                : `MẢNG CUNG ỨNG B2B · ${entry.standingBrand}`}
            </span>
            {entry.targetBuyerRoles.map((role) => (
              <span
                key={role}
                className="rounded border border-zinc-700 bg-zinc-900/90 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
              >
                {role}
              </span>
            ))}
          </div>

          <h1 className="mt-3 max-w-4xl text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
            {entry.h1}
          </h1>

          {/* Visible Verified NAP matching VerifiedNapOrganizationJsonLd 100% */}
          <div className="mt-5 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-zinc-300">
            <strong className="text-white">{VERIFIED_COMPANY_NAP.legalName}</strong> (
            {VERIFIED_COMPANY_NAP.englishLegalName} · Thương hiệu:{" "}
            {VERIFIED_COMPANY_NAP.brands.join(" · ")}) · MST:{" "}
            <strong className="text-orange-300">{VERIFIED_COMPANY_NAP.taxId}</strong> · Xưởng &amp;
            Trụ sở: {VERIFIED_COMPANY_NAP.address} · ĐT/Zalo:{" "}
            <a
              href={`tel:${VERIFIED_COMPANY_NAP.phoneE164}`}
              className="font-bold text-white underline-offset-2 hover:text-[#FF5500] hover:underline"
            >
              {VERIFIED_COMPANY_NAP.phoneDisplay}
            </a>{" "}
            · Email:{" "}
            <a
              href={`mailto:${VERIFIED_COMPANY_NAP.email}`}
              className="text-zinc-200 underline-offset-2 hover:text-[#FF5500] hover:underline"
            >
              {VERIFIED_COMPANY_NAP.email}
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-10 px-4 pt-8 sm:px-6 lg:px-8">
        {/* =================================================================== */}
        {/* SECTION 1: DIRECT 2-3 SENTENCE GEO ANSWER (VISIBLE IN RAW HTML)     */}
        {/* =================================================================== */}
        <section
          aria-labelledby="direct-answer-heading"
          className="rounded-xl border-l-4 border-l-[#FF5500] border-y border-r border-zinc-300 bg-white p-5 shadow-2xs sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="direct-answer-heading"
              className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]"
            >
              01 · Tóm Tắt Kỹ Thuật &amp; Điều Kiện Đáp Ứng Trực Tiếp
            </h2>
            <span className="font-mono text-[11px] font-semibold text-zinc-500">
              Hồ sơ kỹ thuật đã kiểm duyệt · Hiển thị trực tiếp HTML
            </span>
          </div>

          <p
            data-geo-direct-answer="true"
            className="mt-2.5 text-sm font-medium leading-relaxed text-zinc-900 sm:text-base"
          >
            {entry.directAnswer}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href="#b2b-conversion-desk"
              data-b2b-mode={defaultDivision}
              className="inline-flex items-center rounded-lg bg-[#FF5500] px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-orange-600"
            >
              {DIVISION_CTA_COPY[defaultDivision].buttonLabel}
            </a>
            <a
              href="#swatch-dossier-buffer"
              data-b2b-mode="swatch_and_dossier"
              className="inline-flex items-center rounded-lg border border-zinc-800 bg-white px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-zinc-900 transition hover:bg-zinc-900 hover:text-white"
            >
              Nhận Thẻ Mẫu Vải TH- &amp; Hồ Sơ Năng Lực (Chưa Cần Chốt SL) →
            </a>
          </div>
        </section>

        {/* =================================================================== */}
        {/* SECTION 2: COMPACT SPECIFICATION TABLE WITH EXPLICIT UNITS          */}
        {/* =================================================================== */}
        <section
          aria-labelledby="spec-table-heading"
          className="overflow-hidden rounded-xl border border-zinc-300 bg-white shadow-2xs"
        >
          <div className="border-b border-zinc-200 bg-[#F8F9FB] px-5 py-4 sm:px-6">
            <p className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#FF5500]">
              02 · BẢNG THÔNG SỐ KỸ THUẬT CÓ ĐƠN VỊ ĐO RÕ RÀNG
            </p>
            <h2
              id="spec-table-heading"
              className="mt-0.5 text-lg font-black tracking-tight text-zinc-950 sm:text-xl"
            >
              Cấu Hình Vật Liệu, Định Lượng (g/m²), Kết Cấu May &amp; Trạng Thái Chứng Từ
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-zinc-200 text-left text-xs">
              <thead className="bg-zinc-900 font-mono text-[11px] uppercase tracking-wider text-zinc-200">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold">
                    Hạng mục &amp; Mã hệ thống
                  </th>
                  <th scope="col" className="px-4 py-3 font-bold">
                    Thành phần sợi / Vật liệu
                  </th>
                  <th scope="col" className="px-4 py-3 font-bold">
                    Định lượng &amp; Kích thước
                  </th>
                  <th scope="col" className="px-4 py-3 font-bold">
                    Kết cấu kỹ thuật &amp; Kiểm soát QC
                  </th>
                  <th scope="col" className="px-4 py-3 font-bold">
                    Trạng thái hồ sơ / Thử nghiệm
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 bg-white text-zinc-800">
                {entry.specRows.map((row) => (
                  <tr key={row.itemAndCode} className="align-top hover:bg-zinc-50">
                    <th scope="row" className="px-4 py-3 font-extrabold text-zinc-950">
                      {row.itemAndCode}
                    </th>
                    <td className="px-4 py-3 leading-relaxed">{row.compositionOrMaterial}</td>
                    <td className="px-4 py-3 font-mono font-semibold text-zinc-900">
                      {row.weightAndDimension}
                    </td>
                    <td className="px-4 py-3 leading-relaxed">{row.constructionAndQc}</td>
                    <td className="px-4 py-3 leading-relaxed text-zinc-700">
                      {row.dossierStatus}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* =================================================================== */}
        {/* SECTION 3: APPLICATION CONDITIONS & HONEST TECHNICAL BOUNDARIES     */}
        {/* =================================================================== */}
        <section
          aria-labelledby="conditions-boundaries-heading"
          className="grid gap-5 md:grid-cols-2"
        >
          <h2 id="conditions-boundaries-heading" className="sr-only">
            Điều kiện áp dụng và giới hạn kỹ thuật của sản phẩm
          </h2>

          <div className="rounded-xl border border-emerald-300 bg-white p-5 shadow-2xs">
            <p className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-emerald-700">
              03A · ĐIỀU KIỆN ÁP DỤNG PHÙ HỢP
            </p>
            <h3 className="mt-1 text-base font-black text-zinc-950">
              Môi Trường Vận Hành &amp; Kịch Bản Mua Hàng Khuyến Nghị
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-zinc-800">
              {entry.applicationConditions.map((cond) => (
                <li key={cond} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-block h-2 w-2 shrink-0 rounded-full bg-emerald-600"
                  />
                  <span>{cond}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-amber-300 bg-amber-50/40 p-5 shadow-2xs">
            <p className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-amber-800">
              03B · GIỚI HẠN SẢN PHẨM &amp; NGUYÊN TẮC CÔNG BỐ TRUNG THỰC
            </p>
            <h3 className="mt-1 text-base font-black text-zinc-950">
              Phạm Vi Không Khuyến Nghị &amp; Lưu Ý Nghiệm Thu Thực Tế
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-zinc-800">
              {entry.technicalBoundaries.map((limit) => (
                <li key={limit} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-block h-2 w-2 shrink-0 rounded-full bg-amber-600"
                  />
                  <span>{limit}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* =================================================================== */}
        {/* SECTION 4: 4-CLUSTER GEO FAQ (100% OPEN IN INITIAL SSR HTML)        */}
        {/* =================================================================== */}
        <section aria-labelledby="geo-faq-heading" className="space-y-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                04 · CỤM 04 CÂU HỎI KỸ THUẬT &amp; THU MUA TRỌNG TÂM (CHUẨN GEO)
              </p>
              <h2
                id="geo-faq-heading"
                className="mt-0.5 text-xl font-black tracking-tight text-zinc-950 sm:text-2xl"
              >
                Giải Đáp Trực Tiếp Theo Môi Trường, Đánh Đổi Vật Liệu, MOQ &amp; Chứng Từ Nghiệm Thu
              </h2>
            </div>
            <span className="font-mono text-[11px] text-zinc-500">
              Đồng bộ 100% với Schema.org FAQPage
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {entry.geoFaqs.map((faq) => {
              const groupMeta = GEO_QUESTION_GROUP_LABELS[faq.group];
              const ctaMeta = DIVISION_CTA_COPY[faq.targetDivision];
              return (
                <article
                  key={faq.question}
                  data-geo-faq-item="true"
                  className="flex flex-col justify-between rounded-xl border border-zinc-300 bg-white p-5 shadow-2xs"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="rounded bg-zinc-900 px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-orange-300">
                        {groupMeta.badge}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500">
                        Chủ đề: {faq.sourceKeyword}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-sm font-black leading-snug text-zinc-950 sm:text-base">
                      {faq.question}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-zinc-700 sm:text-[13px]">
                      {faq.answer}
                    </p>
                  </div>

                  {/* Immediate Division-Matched B2B Conversion Trigger under each GEO Question */}
                  <div className="mt-4 rounded-lg border border-zinc-200 bg-[#F7F8FA] p-3">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-600">
                      {ctaMeta.badge}
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-600">{ctaMeta.fieldsHint}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <a
                        href="#b2b-conversion-desk"
                        data-b2b-mode={faq.targetDivision}
                        className="inline-flex items-center rounded bg-zinc-950 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white transition hover:bg-[#FF5500]"
                      >
                        {ctaMeta.buttonLabel}
                      </a>
                      <a
                        href="#swatch-dossier-buffer"
                        data-b2b-mode="swatch_and_dossier"
                        className="text-[11px] font-bold text-zinc-700 underline-offset-2 hover:text-[#FF5500] hover:underline"
                      >
                        Nhận thẻ mẫu vải trước
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* =================================================================== */}
        {/* SECTION 5: CONTEXTUAL B2B RFQ DESK + SWATCH & DOSSIER BUFFER        */}
        {/* =================================================================== */}
        <B2bConversionSuite
          defaultDivision={defaultDivision}
          sourcePagePath={pagePath}
          industrySlug={kind === "industry" ? entry.slug : undefined}
          recommendedSwatchCodes={recommendedSwatchCodes}
          suggestedBundleItems={suggestedBundleItems}
          swatchOfferCopy={swatchOfferCopy}
        />

        {/* =================================================================== */}
        {/* SECTION 6: SOFT SINGLE-VENDOR INDUSTRY CROSS-SELL BRIDGE            */}
        {/* =================================================================== */}
        {kind === "industry" && (
          <section
            aria-labelledby="cross-sell-bridge-heading"
            className="rounded-xl border-2 border-zinc-900 bg-[#0B0D11] p-5 text-white shadow-sm sm:p-6"
          >
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="max-w-3xl space-y-1.5">
                <p className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#FF5500]">
                  ĐỒNG BỘ TRÊN MỘT ĐẦU MỐI CHỨNG TỪ · BÁN CHÉO THEO NGÀNH {entry.sectorName.toUpperCase()}
                </p>
                <h2
                  id="cross-sell-bridge-heading"
                  className="text-lg font-black leading-snug text-white sm:text-xl"
                >
                  {entry.crossSellBridge.heading}
                </h2>
                <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  {entry.crossSellBridge.summary}
                </p>
                <p className="pt-1 font-mono text-[11px] text-orange-300">
                  Gợi ý gói đồng bộ: {entry.crossSellBridge.suggestedBundleItems}
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col">
                <a
                  href="#b2b-conversion-desk"
                  data-b2b-mode="consolidated_bundle"
                  className="inline-flex items-center justify-center rounded-lg bg-[#FF5500] px-4 py-3 text-center text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-orange-500"
                >
                  Gửi Danh Sách Gộp 1 Báo Giá &amp; 1 Bộ Chứng Từ →
                </a>
                <a
                  href="#swatch-dossier-buffer"
                  data-b2b-mode="swatch_and_dossier"
                  className="inline-flex items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-center text-xs font-bold text-zinc-200 transition hover:border-white hover:text-white"
                >
                  Đăng ký thẻ mẫu vải &amp; hồ sơ năng lực trước
                </a>
              </div>
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* SECTION 7: RELATED STUDIO SKUS (100% PRODUCT JSON-LD PARITY)        */}
        {/* =================================================================== */}
        {relatedProducts.length > 0 && (
          <section aria-labelledby="related-skus-heading" className="space-y-4">
            <div>
              <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                05 · DANH MỤC MÃ SẢN PHẨM THAM CHIẾU TRONG HỆ THỐNG WORKX®
              </p>
              <h2
                id="related-skus-heading"
                className="mt-0.5 text-xl font-black tracking-tight text-zinc-950"
              >
                {itemListName}
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((product) => {
                const catLabel = CATEGORY_META[product.category].label;
                return (
                  <article
                    key={product.sku}
                    className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-300 bg-white shadow-2xs"
                  >
                    <div>
                      <Link
                        href={`/products/${encodeURIComponent(product.sku)}`}
                        className="block aspect-square overflow-hidden border-b border-zinc-200 bg-[#F4F5F8] p-3"
                      >
                        <img
                          src={product.images[0].url}
                          alt={product.images[0].alt}
                          width={600}
                          height={600}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain"
                        />
                      </Link>
                      <div className="space-y-1.5 p-4">
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                          <span className="font-extrabold text-[#FF5500]">{product.sku}</span>
                          <span className="text-zinc-500">{catLabel}</span>
                        </div>
                        <h3 className="text-sm font-black leading-snug text-zinc-950">
                          <Link
                            href={`/products/${encodeURIComponent(product.sku)}`}
                            className="hover:text-[#FF5500]"
                          >
                            {product.name}
                          </Link>
                        </h3>
                        <p className="text-xs leading-relaxed text-zinc-600">
                          {product.description}
                        </p>
                        <ul className="flex flex-wrap gap-1 pt-1">
                          {product.standards.map((std) => (
                            <li
                              key={`${std.body}-${std.code}`}
                              className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-800"
                            >
                              {formatStandardFull(std)}
                            </li>
                          ))}
                        </ul>
                        <dl className="space-y-0.5 border-t border-zinc-100 pt-2 font-mono text-[10px] text-zinc-600">
                          <div>
                            <dt className="inline font-bold text-zinc-800">Thương hiệu: </dt>
                            <dd className="inline">
                              WORKX® by VINATEX VN (VTGS) — VINATEX VN CO., LTD. (VTGS)
                            </dd>
                          </div>
                          <div>
                            <dt className="inline font-bold text-zinc-800">MOQ / Đóng gói: </dt>
                            <dd className="inline">
                              {product.moq} {product.uom} · Bội số ×{product.orderIncrement}{" "}
                              {product.uom} · {product.leadTimeDays} DAY
                            </dd>
                          </div>
                          <div>
                            <dt className="inline font-bold text-zinc-800">Dải cỡ: </dt>
                            <dd className="inline">{product.sizes.join(", ")}</dd>
                          </div>
                          <div>
                            <dt className="inline font-bold text-zinc-800">Màu sắc: </dt>
                            <dd className="inline">{product.colors.join(", ")}</dd>
                          </div>
                        </dl>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 border-t border-zinc-200 bg-zinc-50 p-3">
                      <Link
                        href={`/products/${encodeURIComponent(product.sku)}`}
                        className="flex-1 rounded bg-zinc-950 px-2.5 py-2 text-center text-[11px] font-extrabold uppercase tracking-wider text-white transition hover:bg-[#FF5500]"
                      >
                        Chi tiết mã SKU
                      </Link>
                      <a
                        href={product.datasheetUrl}
                        className="rounded border border-zinc-300 bg-white px-2.5 py-2 font-mono text-[11px] font-bold text-zinc-800 transition hover:border-zinc-900"
                      >
                        PDF
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* SECTION 8: CLUSTERED INTERNAL LINKING (3 DIVISIONS & 8 INDUSTRIES)  */}
        {/* =================================================================== */}
        <section
          aria-labelledby="cluster-nav-heading"
          className="rounded-xl border border-zinc-300 bg-white p-5 sm:p-6"
        >
          <h2 id="cluster-nav-heading" className="text-base font-black uppercase text-zinc-950">
            Hệ Thống Chuyên Trang Kỹ Thuật 03 Mảng Cung Ứng &amp; 08 Ngành Rủi Ro
          </h2>

          <div className="mt-4 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#FF5500]">
                03 MẢNG CUNG ỨNG B2B CHỦ LỰC
              </p>
              <ul className="mt-2.5 space-y-2">
                {B2B_DIVISION_PAGES.map((div) => {
                  const isCurrent = kind === "division" && entry.slug === div.slug;
                  return (
                    <li key={div.slug}>
                      <Link
                        href={`/divisions/${div.slug}`}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`block rounded-lg border px-3.5 py-2.5 text-xs font-bold transition ${
                          isCurrent
                            ? "border-[#FF5500] bg-orange-50/50 text-zinc-950"
                            : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-zinc-900"
                        }`}
                      >
                        {div.shortLabel} →
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#FF5500]">
                08 HỒ SƠ KỸ THUẬT GIẢI PHÁP THEO NGÀNH RỦI RO
              </p>
              <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {INDUSTRY_GEO_PAGES.map((ind) => {
                  const isCurrent = kind === "industry" && entry.slug === ind.slug;
                  return (
                    <li key={ind.slug}>
                      <Link
                        href={`/industries/${ind.slug}`}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-bold transition ${
                          isCurrent
                            ? "border-[#FF5500] bg-orange-50/50 text-zinc-950"
                            : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-zinc-900"
                        }`}
                      >
                        <span>
                          {ind.code} · {ind.sectorName}
                        </span>
                        <span aria-hidden="true" className="text-[#FF5500]">
                          →
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
