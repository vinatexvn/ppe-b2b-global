import { EDITORIAL_ARTICLES } from "@/components/brand-content";
import { InsightRfqActionDock } from "@/components/editorial-insights";
import { CATEGORY_META } from "@/components/format";
import { BreadcrumbJsonLd, InsightsHubJsonLd } from "@/components/product-json-ld";
import { canonicalUrl, CATEGORY_SLUG_BY_KEY } from "@/components/seo";
import { resolveRobotsMetadata } from "@/components/seo-server";
import type { Metadata } from "next";
import Link from "next/link";

export async function generateMetadata(): Promise<Metadata> {
  const robots = await resolveRobotsMetadata();
  const canonical = canonicalUrl("/insights");

  return {
    title: "Factory Engineering, PPE Quality Control & B2B Export Insights",
    description:
      "Explore 6 in-depth B2B PPE manufacturing & procurement reports from VINATEX VN (VTGS) in Ho Chi Minh City: 100% Hashima needle detection, automated workwear sewing lines, 4-point fabric inspection, ASIAFAS 2026 FR audits, and FOB/CIF/DDP Cat Lai (VNCLI) export.",
    robots,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: "WORKX® × VINATEX VN (VTGS) – Industrial Workwear & Safety Footwear",
      title: "VTGS × WORKX® Factory Engineering, PPE Quality Control & B2B Export Insights",
      description:
        "6 studio-documented factory and international trade exhibition reports covering Hashima needle-free cleanrooms, Bruce/Hikari automated lines, 32 TH- functional fabrics, and head-to-toe WORKX® PPE (MOQ: 300pcs).",
      images: [
        {
          url: "/images/editorial/vtgs-district12-automated-garment-plant-panorama.webp",
          width: 1440,
          height: 900,
          alt: "VINATEX VN (VTGS) Automated Garment & PPE Plant in District 12, Ho Chi Minh City",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "VTGS × WORKX® Factory Engineering & B2B PPE Insights",
      description:
        "Inside our District 12 automated PPE garment plant, Hashima needle-detection cleanroom, 32-fabric TH- archive, and ASIAFAS 2026 international buyer audits.",
      images: [
        {
          url: "/images/editorial/vtgs-district12-automated-garment-plant-panorama.webp",
          alt: "VINATEX VN (VTGS) Automated Garment & PPE Plant in District 12, Ho Chi Minh City",
        },
      ],
    },
  };
}

export default function InsightsHubPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Factory & B2B Insights", path: "/insights" },
  ] as const;

  const totalPhotos = EDITORIAL_ARTICLES.reduce((acc, a) => acc + a.gallery.length, 0);

  return (
    <main className="bg-[#F3F4F6] pb-16">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <InsightsHubJsonLd articles={EDITORIAL_ARTICLES} />

      {/* Industrial Hero Header */}
      <section className="border-b border-zinc-800 bg-[#0B0D11] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 font-mono text-xs text-zinc-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition hover:text-[#FF5500]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-zinc-600">
                /
              </li>
              <li className="font-bold text-white">Factory Engineering &amp; B2B PPE Insights</li>
            </ol>
          </nav>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-3 lg:col-span-8">
              <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                VINATEX VN (VTGS) × WORKX® · TECHNICAL JOURNAL &amp; PLANT ARCHIVE
              </p>
              <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                Factory Engineering, PPE Quality Control &amp; Global B2B Export Programs
              </h1>
              <p className="max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                Studio-documented dispatches from our automated garment manufacturing facility in
                District 12, Ho Chi Minh City and international PPE trade exhibitions—engineered for
                European, North American, Japanese, and FDI procurement directors.
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-3 rounded-xl border border-zinc-800 bg-zinc-900/80 p-4 font-mono lg:col-span-4">
              <div>
                <dt className="text-[10px] font-bold uppercase text-zinc-400">B2B PROGRAMS</dt>
                <dd className="mt-1 text-xl font-black text-white">{EDITORIAL_ARTICLES.length}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase text-zinc-400">PLANT PHOTOS</dt>
                <dd className="mt-1 text-xl font-black text-[#FF5500]">{totalPhotos}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase text-zinc-400">UNIFIED MOQ</dt>
                <dd className="mt-1 text-sm font-black text-emerald-400 sm:text-base">300pcs</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 6 Comprehensive Multi-Photo B2B Program Articles */}
      <section className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {EDITORIAL_ARTICLES.map((article) => {
            const catMeta = CATEGORY_META[article.targetCategory];
            const catSlug = CATEGORY_SLUG_BY_KEY[article.targetCategory];
            return (
              <article
                key={article.id}
                className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs transition hover:border-zinc-900 hover:shadow-xl"
              >
                <div className="grid lg:grid-cols-12">
                  {/* Left: Hero Studio Photo + 4-Plate Strip */}
                  <div className="flex flex-col justify-between bg-[#0B0D11] lg:col-span-6">
                    <Link
                      href={`/insights/${article.id}`}
                      className="relative block aspect-16/10 w-full overflow-hidden"
                    >
                      <img
                        src={article.image}
                        alt={article.imageAlt}
                        width={1440}
                        height={900}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-103"
                      />
                      <span className="absolute top-3 left-3 rounded-xs bg-[#FF5500] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white">
                        {article.programCode}
                      </span>
                    </Link>

                    <div className="grid grid-cols-4 gap-1.5 border-t border-zinc-800 p-2.5">
                      {article.gallery.map((g, gIdx) => (
                        <Link
                          key={g.url}
                          href={`/insights/${article.id}`}
                          aria-label={`${article.title} — Plate ${gIdx + 1}`}
                          className="overflow-hidden rounded border border-zinc-800 transition hover:border-[#FF5500]"
                        >
                          <img
                            src={g.url}
                            alt={g.alt}
                            width={320}
                            height={200}
                            loading="lazy"
                            decoding="async"
                            className="aspect-16/10 w-full object-cover"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Right: Executive Summary, Telemetry Metrics & Internal SEO Links */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-zinc-500">
                        <span>{article.dateLabel}</span>
                        <span>{article.readTime}</span>
                      </div>

                      <h2 className="text-xl font-black leading-snug tracking-tight text-zinc-950 transition group-hover:text-[#FF5500] sm:text-2xl">
                        <Link href={`/insights/${article.id}`}>{article.title}</Link>
                      </h2>

                      <p className="text-sm leading-relaxed text-zinc-600">{article.excerpt}</p>

                      <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {article.specMetrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-2"
                          >
                            <dt className="font-mono text-[9px] font-bold uppercase text-zinc-500">
                              {m.label}
                            </dt>
                            <dd className="mt-0.5 font-mono text-[11px] font-extrabold text-zinc-950">
                              {m.value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      <ul className="space-y-1.5 border-t border-zinc-100 pt-3 text-xs text-zinc-700">
                        {article.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FF5500]"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-4">
                      <Link
                        href={`/insights/${article.id}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#FF5500]"
                      >
                        <span>Read Full Technical Article</span>
                        <span aria-hidden="true">→</span>
                      </Link>

                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/categories/${catSlug}`}
                          className="rounded border border-zinc-300 bg-zinc-50 px-2.5 py-1.5 font-mono text-[11px] font-bold text-zinc-700 transition hover:border-zinc-950 hover:text-zinc-950"
                        >
                          {catMeta.shortLabel}
                        </Link>
                        {article.relatedSkus.slice(0, 2).map((sku) => (
                          <Link
                            key={sku}
                            href={`/products/${encodeURIComponent(sku)}`}
                            className="rounded border border-zinc-200 px-2 py-1.5 font-mono text-[11px] font-semibold text-zinc-600 transition hover:border-[#FF5500] hover:text-[#FF5500]"
                          >
                            {sku}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <InsightRfqActionDock
          categoryLabel="All 111 WORKX® PPE SKUs"
          categorySlug="protective-clothing"
        />
      </section>
    </main>
  );
}
