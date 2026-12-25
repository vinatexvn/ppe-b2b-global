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
  const robots = await resolveRobotsMetadata("/divisions");
  const canonical = canonicalUrl("/divisions");

  return {
    title: "03 Mảng Cung Ứng B2B Chủ Lực: Vải Bảo Hộ, Gia Công May Mặc & Thiết Bị An Toàn",
    description:
      "Hệ thống cung ứng B2B trực tiếp từ CÔNG TY TNHH VINATEX VN (Quận 12, TP.HCM): (1) Vải bảo hộ & đồng phục TH Textile bán theo mét, (2) Gia công may mặc đồng phục VTGS – WORKX® dò kim Fe 1,2 mm, (3) Thiết bị an toàn lao động WORKX®.",
    robots,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      url: canonical,
      siteName: "WORKX® × CÔNG TY TNHH VINATEX VN (VTGS)",
      title: "03 Mảng Cung Ứng B2B Chủ Lực | TH Textile · VTGS · WORKX®",
      description:
        "Tách bạch rõ thông số kỹ thuật, giới hạn phạm vi và biểu mẫu báo giá B2B cho Vải bảo hộ, Gia công may mặc và Thiết bị an toàn lao động.",
      images: [
        {
          url: "/images/editorial/vtgs-district12-automated-garment-plant-panorama.webp",
          width: 1440,
          height: 900,
          alt: "Hệ thống 03 mảng cung ứng B2B CÔNG TY TNHH VINATEX VN (VTGS · WORKX® · TH Textile)",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "03 Mảng Cung Ứng B2B Chủ Lực | TH Textile · VTGS · WORKX®",
      description:
        "Vải bảo hộ bán theo mét, Gia công may mặc Quận 12 và Thiết bị an toàn lao động WORKX® trên một đầu mối pháp nhân.",
      images: [
        {
          url: "/images/editorial/vtgs-district12-automated-garment-plant-panorama.webp",
          alt: "Hệ thống 03 mảng cung ứng B2B CÔNG TY TNHH VINATEX VN (VTGS · WORKX® · TH Textile)",
        },
      ],
    },
  };
}

export default function B2bDivisionsHubPage() {
  const breadcrumbs = [
    { name: "Trang chủ", path: "/" },
    { name: "03 Mảng Cung Ứng B2B", path: "/divisions" },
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
              <li className="font-bold text-orange-300">03 Mảng Cung Ứng B2B</li>
            </ol>
          </nav>

          <span className="rounded bg-[#FF5500] px-2.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-white">
            TH TEXTILE · VTGS · WORKX® — CUNG ỨNG TRỰC TIẾP TỪ QUẬN 12, TP.HCM
          </span>

          <h1 className="mt-3 max-w-4xl text-2xl font-black leading-tight tracking-tight sm:text-3xl lg:text-4xl">
            03 Mảng Cung Ứng B2B: Vải Bảo Hộ Theo Mét, Gia Công May Mặc &amp; Thiết Bị An Toàn
          </h1>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300">
            Khách hàng doanh nghiệp có thể đặt riêng từng mảng theo đúng biểu mẫu kỹ thuật chuyên
            biệt hoặc gộp cả vải/đồng phục lẫn thiết bị bảo hộ cá nhân trên một đầu mối báo giá và
            một bộ chứng từ hóa đơn GTGT duy nhất.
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
        <section aria-labelledby="divisions-cards-heading" className="grid gap-5 lg:grid-cols-3">
          <h2 id="divisions-cards-heading" className="sr-only">
            Chi tiết 03 mảng cung ứng B2B
          </h2>
          {B2B_DIVISION_PAGES.map((div, index) => (
            <article
              key={div.slug}
              className="flex flex-col justify-between rounded-xl border border-zinc-300 bg-white p-5 shadow-2xs transition hover:border-zinc-950 hover:shadow-md"
            >
              <div>
                <span className="rounded bg-zinc-900 px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-orange-300">
                  MẢNG 0{index + 1} · {div.standingBrand}
                </span>
                <h3 className="mt-2.5 text-lg font-black leading-snug text-zinc-950">
                  <Link href={`/divisions/${div.slug}`} className="hover:text-[#FF5500]">
                    {div.shortLabel}
                  </Link>
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-700">{div.directAnswer}</p>
                <ul className="mt-3 space-y-1.5 border-t border-zinc-100 pt-3 text-xs text-zinc-600">
                  {div.specRows.slice(0, 3).map((row) => (
                    <li key={row.itemAndCode}>
                      <strong className="text-zinc-900">{row.itemAndCode}:</strong>{" "}
                      {row.weightAndDimension}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-col gap-2 border-t border-zinc-100 pt-4">
                <Link
                  href={`/divisions/${div.slug}`}
                  className="inline-flex items-center justify-center rounded-lg bg-zinc-950 px-3.5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#FF5500]"
                >
                  Xem Hồ Sơ Kỹ Thuật &amp; FAQ →
                </Link>
                <a
                  href="#b2b-conversion-desk"
                  data-b2b-mode={div.key}
                  className="inline-flex items-center justify-center rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 py-2 text-xs font-bold text-zinc-800 transition hover:border-zinc-900"
                >
                  Mở biểu mẫu báo giá mảng này
                </a>
              </div>
            </article>
          ))}
        </section>

        {/* Cross-Link to 8 Industry GEO Pages */}
        <section
          aria-labelledby="industries-crosslink-heading"
          className="rounded-xl border border-zinc-300 bg-white p-5 sm:p-6"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                TRA CỨU THEO MÔI TRƯỜNG RỦI RO THỰC TẾ
              </p>
              <h2
                id="industries-crosslink-heading"
                className="mt-0.5 text-lg font-black text-zinc-950 sm:text-xl"
              >
                08 Hồ Sơ Kỹ Thuật Theo Ngành Công Nghiệp
              </h2>
            </div>
            <Link
              href="/industries"
              className="font-mono text-xs font-extrabold text-[#FF5500] hover:underline"
            >
              Mở toàn bộ danh mục 08 ngành →
            </Link>
          </div>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRY_GEO_PAGES.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs font-bold text-zinc-800 transition hover:border-[#FF5500] hover:text-zinc-950"
              >
                <span>
                  {ind.code} · {ind.sectorName}
                </span>
                <span aria-hidden="true" className="text-[#FF5500]">
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <B2bConversionSuite
          defaultDivision="protective_fabrics"
          sourcePagePath="/divisions"
          recommendedSwatchCodes="TH-Y-266 (Kaki T/C 235 g/m²), TH-Y-161 (100% Cotton 270 g/m²), TH-ESD-01, TH-Y-FR3 (330 g/m²)"
          suggestedBundleItems="Vải bảo hộ TH- / Đồng phục may tại Quận 12 + Giày bảo hộ cổ thấp + Mũ bảo hộ & Găng tay"
        />
      </div>
    </main>
  );
}
