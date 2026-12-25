import { B2bConversionSuite } from "@/components/geo/b2b-conversion-suite";
import {
  BreadcrumbJsonLd,
  VerifiedNapOrganizationJsonLd,
} from "@/components/product-json-ld";
import { canonicalUrl } from "@/components/seo";
import { resolveRobotsMetadata } from "@/components/seo-server";
import {
  B2B_DIVISION_PAGES,
  INDUSTRY_GEO_PAGES,
  VERIFIED_COMPANY_NAP,
} from "@/data/geo-solutions";
import type { Metadata } from "next";
import Link from "next/link";

export async function generateMetadata(): Promise<Metadata> {
  const robots = await resolveRobotsMetadata("/industries");
  const canonical = canonicalUrl("/industries");

  return {
    title: "Hồ Sơ Kỹ Thuật BHLĐ & Đồng Phục Theo 08 Ngành Rủi Ro (Chuẩn GEO)",
    description:
      "Bộ 08 hồ sơ kỹ thuật bảo hộ lao động, vải bảo hộ TH- và đồng phục sản xuất tại Quận 12, TP.HCM cho ngành cơ khí hàn, điện tử ESD, xây dựng, điện lực, kho vận cảng, điện lạnh, nhà máy công nghiệp & thực phẩm dược phẩm.",
    robots,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      url: canonical,
      siteName: "WORKX® × CÔNG TY TNHH VINATEX VN (VTGS)",
      title: "Hồ Sơ Kỹ Thuật BHLĐ & Đồng Phục Theo 08 Ngành Rủi Ro | WORKX® × VTGS",
      description:
        "Tra cứu trực tiếp thông số kỹ thuật có đơn vị đo rõ ràng, điều kiện áp dụng, giới hạn trung thực và 32 câu hỏi GEO cho 08 ngành công nghiệp.",
      images: [
        {
          url: "/images/editorial/vtgs-district12-automated-garment-plant-panorama.webp",
          width: 1440,
          height: 900,
          alt: "Nhà máy sản xuất đồng phục & bảo hộ lao động CÔNG TY TNHH VINATEX VN (VTGS) Quận 12",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Hồ Sơ Kỹ Thuật BHLĐ & Đồng Phục Theo 08 Ngành Rủi Ro | WORKX® × VTGS",
      description:
        "08 hồ sơ kỹ thuật theo ngành kèm luồng báo giá B2B tách mảng và đăng ký thẻ mẫu vải Thiệu Hưng Textile.",
      images: [
        {
          url: "/images/editorial/vtgs-district12-automated-garment-plant-panorama.webp",
          alt: "Nhà máy sản xuất đồng phục & bảo hộ lao động CÔNG TY TNHH VINATEX VN (VTGS) Quận 12",
        },
      ],
    },
  };
}

export default function IndustriesGeoHubPage() {
  const breadcrumbs = [
    { name: "Trang chủ", path: "/" },
    { name: "Giải pháp BHLĐ theo 08 Ngành", path: "/industries" },
  ] as const;

  return (
    <main className="bg-[#F3F4F6] pb-16">
      <VerifiedNapOrganizationJsonLd />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <header className="border-b-4 border-[#FF5500] bg-[#0B0D11] text-white">
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-11 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-zinc-400">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Trang chủ
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-bold text-orange-300">Giải pháp BHLĐ theo 08 Ngành</li>
            </ol>
          </nav>

          <span className="rounded bg-[#FF5500] px-2.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-white">
            HỒ SƠ KỸ THUẬT CHUẨN HÓA THEO NGÀNH · 08 NGÀNH × 32 CÂU HỎI GEO
          </span>

          <h1 className="mt-3 max-w-4xl text-2xl font-black leading-tight tracking-tight sm:text-3xl lg:text-4xl">
            Hồ Sơ Kỹ Thuật Bảo Hộ Lao Động, Đồng Phục &amp; Vải Bảo Hộ Theo 08 Ngành Rủi Ro
          </h1>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300">
            Mỗi chuyên trang ngành cung cấp trực tiếp trong HTML câu trả lời tóm tắt 2–3 câu, bảng
            thông số có đơn vị đo rõ ràng (g/m², m, mm, %, tháng), điều kiện áp dụng và giới hạn
            sản phẩm trung thực kèm 04 nhóm câu hỏi GEO phục vụ Phòng Thu mua, Kỹ sư HSE và QA nhà
            máy.
          </p>

          <div className="mt-5 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-zinc-300">
            <strong className="text-white">{VERIFIED_COMPANY_NAP.legalName}</strong> (
            {VERIFIED_COMPANY_NAP.englishLegalName} · Thương hiệu:{" "}
            {VERIFIED_COMPANY_NAP.brands.join(" · ")}) · MST:{" "}
            <strong className="text-orange-300">{VERIFIED_COMPANY_NAP.taxId}</strong> ·{" "}
            {VERIFIED_COMPANY_NAP.address} · ĐT/Zalo: {VERIFIED_COMPANY_NAP.phoneDisplay} · Email:{" "}
            {VERIFIED_COMPANY_NAP.email}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-10 px-4 pt-8 sm:px-6 lg:px-8">
        {/* 8 Industry Cards */}
        <section aria-labelledby="eight-industries-heading" className="space-y-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                01 · CỤM CHUYÊN TRANG GIẢI PHÁP THEO NGÀNH RỦI RO
              </p>
              <h2
                id="eight-industries-heading"
                className="mt-0.5 text-xl font-black tracking-tight text-zinc-950 sm:text-2xl"
              >
                Chọn Ngành Để Tra Cứu Cấu Hình Kỹ Thuật, Giới Hạn Phạm Vi &amp; Chứng Từ Nghiệm Thu
              </h2>
            </div>
            <Link
              href="/divisions"
              className="font-mono text-xs font-extrabold text-[#FF5500] hover:underline"
            >
              Xem 03 Mảng Cung Ứng Chủ Lực (Vải · Gia công · Thiết bị) →
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {INDUSTRY_GEO_PAGES.map((ind) => (
              <article
                key={ind.slug}
                className="flex flex-col justify-between rounded-xl border border-zinc-300 bg-white p-5 shadow-2xs transition hover:border-zinc-950 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded bg-zinc-900 px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-orange-300">
                      {ind.code} · ƯU TIÊN NHÓM {ind.priorityTier}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      04 câu hỏi GEO · {ind.specRows.length} cấu hình thông số
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-black leading-snug text-zinc-950">
                    <Link href={`/industries/${ind.slug}`} className="hover:text-[#FF5500]">
                      {ind.sectorName}
                    </Link>
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-700">{ind.directAnswer}</p>

                  <p className="mt-3 font-mono text-[11px] text-zinc-600">
                    <strong className="text-zinc-900">Mã vải đề xuất nhận thẻ mẫu:</strong>{" "}
                    {ind.recommendedSwatchCodes}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3.5">
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="inline-flex items-center rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#FF5500]"
                  >
                    Mở Hồ Sơ Kỹ Thuật Ngành →
                  </Link>
                  <a
                    href="#b2b-conversion-desk"
                    data-b2b-mode={ind.primaryDivision}
                    className="text-xs font-bold text-zinc-700 underline-offset-2 hover:text-[#FF5500] hover:underline"
                  >
                    Gửi yêu cầu báo giá nhanh
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3 Core B2B Supply Divisions Summary */}
        <section
          aria-labelledby="three-divisions-bridge-heading"
          className="rounded-xl border border-zinc-300 bg-white p-5 sm:p-6"
        >
          <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
            02 · BA MẢNG CUNG ỨNG TRỰC TIẾP TRÊN MỘT HỆ THỐNG PHÁP NHÂN
          </p>
          <h2
            id="three-divisions-bridge-heading"
            className="mt-0.5 text-lg font-black text-zinc-950 sm:text-xl"
          >
            Tách Riêng Hoặc Gộp Chung Trên Một Đầu Mối Chứng Từ GTGT
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {B2B_DIVISION_PAGES.map((div) => (
              <Link
                key={div.slug}
                href={`/divisions/${div.slug}`}
                className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-[#F8F9FB] p-4 transition hover:border-[#FF5500]"
              >
                <div>
                  <span className="font-mono text-[10px] font-extrabold uppercase text-[#FF5500]">
                    {div.standingBrand}
                  </span>
                  <h3 className="mt-1 text-sm font-black text-zinc-950">{div.shortLabel}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                    {div.metaDescription}
                  </p>
                </div>
                <span className="mt-3 font-mono text-xs font-extrabold text-zinc-900">
                  Xem hồ sơ mảng →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Direct Conversion Suite */}
        <B2bConversionSuite
          defaultDivision="garment_manufacturing"
          sourcePagePath="/industries"
          recommendedSwatchCodes="TH-Y-266 (Kaki T/C 235 g/m²), TH-Y-161 (100% Cotton 270 g/m²), TH-ESD-01, TH-Y-FR3 (330 g/m²)"
          suggestedBundleItems="Đồng phục bảo hộ may tại Quận 12 + Giày bảo hộ cổ thấp + Mũ bảo hộ & Găng tay theo ngành"
        />
      </div>
    </main>
  );
}
