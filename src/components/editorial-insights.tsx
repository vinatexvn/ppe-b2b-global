"use client";

import { findSku, type PpeCategory } from "@/data/ppe-schema";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  EDITORIAL_ARTICLES,
  type EditorialArticle,
  type EditorialGalleryItem,
} from "./brand-content";
import { CATEGORY_META } from "./format";
import { ScrollReveal } from "./mascot-motion";
import { useRfq } from "./rfq-context";

/**
 * Interactive 4-Photo Studio Gallery Viewer used on /insights/[slug] and inside the quick-reader modal.
 */
export function InsightArticleGallery({
  gallery,
  title,
}: {
  readonly gallery: readonly EditorialGalleryItem[];
  readonly title: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = gallery[activeIdx] ?? gallery[0];

  if (!current) return null;

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-[#0B0D11] shadow-lg">
        <div className="aspect-16/10 w-full overflow-hidden">
          <img
            src={current.url}
            alt={current.alt}
            width={1440}
            height={900}
            decoding="async"
            className="h-full w-full object-cover transition-all duration-500"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 bg-[#0F1218] px-4 py-2.5 text-xs text-zinc-300">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#FF5500]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5500]" />
            <span>
              PLATE {String(activeIdx + 1).padStart(2, "0")}/{String(gallery.length).padStart(2, "0")} ·{" "}
              {current.locationTag}
            </span>
          </span>
          <span className="font-mono text-[10px] text-zinc-400">
            STUDIO-MASTERED 1440×900 · VTGS ARCHIVE
          </span>
        </div>
        <p className="border-t border-zinc-800/80 bg-[#0B0D11] px-4 py-2.5 text-xs leading-relaxed text-zinc-300">
          {current.caption}
        </p>
      </div>

      {gallery.length > 1 && (
        <div
          role="tablist"
          aria-label={`Photo gallery for ${title}`}
          className="grid grid-cols-4 gap-2 sm:gap-3"
        >
          {gallery.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.url}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className={`group relative overflow-hidden rounded-lg border text-left transition ${
                  isActive
                    ? "border-[#FF5500] ring-2 ring-[#FF5500]/40"
                    : "border-zinc-200 opacity-80 hover:border-zinc-400 hover:opacity-100"
                }`}
              >
                <div className="aspect-16/10 w-full overflow-hidden bg-zinc-900">
                  <img
                    src={item.url}
                    alt={item.alt}
                    width={360}
                    height={225}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <span
                  className={`block truncate px-2 py-1 font-mono text-[9px] font-bold uppercase ${
                    isActive ? "bg-[#FF5500] text-white" : "bg-zinc-900 text-zinc-300"
                  }`}
                >
                  0{idx + 1} · {item.locationTag.split("·")[0]?.trim()}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/**
 * Interactive RFQ CTA Dock used inside standalone /insights and /insights/[slug] SEO pages.
 */
export function InsightRfqActionDock({
  relatedSkus,
  categoryLabel,
  categorySlug,
}: {
  readonly relatedSkus?: readonly string[];
  readonly categoryLabel: string;
  readonly categorySlug: string;
}) {
  const { openDrawer, addLine } = useRfq();

  const handleLoadProgramSkus = () => {
    if (relatedSkus && relatedSkus.length > 0) {
      for (const sku of relatedSkus) {
        const product = findSku(sku);
        if (product) {
          addLine(product, { quantity: product.moq, openDrawer: false });
        }
      }
    }
    openDrawer();
  };

  return (
    <div className="rounded-2xl border border-zinc-800 bg-[#0B0D11] p-6 text-white shadow-lg sm:p-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#FF5500]">
            DIRECT FACTORY B2B RFQ · MOQ: 300PCS PER SKU
          </p>
          <h3 className="text-xl font-black tracking-tight text-white sm:text-2xl">
            Ready to Source Certified WORKX® PPE or Commission a 7-Day OEM Counter-Sample?
          </h3>
          <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
            Connect directly with the VINATEX VN (VTGS) export merchandising desk in Ho Chi Minh
            City for physical QR-coded TH- swatch hangers, FOB / CIF / DDP Cat Lai (VNCLI) shipping
            quotes, and EVFTA EUR.1 / Japan VJEPA origin documentation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleLoadProgramSkus}
            className="inline-flex items-center gap-2 rounded-lg bg-[#FF5500] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition hover:bg-orange-500"
          >
            <span>
              {relatedSkus && relatedSkus.length > 0
                ? `Quote Featured SKUs (MOQ: 300pcs)`
                : "Open Official B2B RFQ Drawer"}
            </span>
            <span aria-hidden="true">→</span>
          </button>

          <Link
            href={`/categories/${categorySlug}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 font-mono text-xs font-bold text-zinc-200 transition hover:border-white hover:text-white"
          >
            <span>Browse {categoryLabel}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

interface EditorialInsightsSectionProps {
  readonly onFilterDivision: (category: PpeCategory) => void;
  readonly onOpenRfq: () => void;
}

/**
 * MASCOT Workwear-style "Factory Engineering Programs, Trade Exhibitions & B2B SEO Content" magazine section.
 * Showcases all 6 flagship articles with studio-retouched VTGS factory & ASIAFAS 2026 photography,
 * multi-photo filmstrip previews, interactive quick-reader modal, and crawlable /insights/[slug] SEO links.
 */
export function EditorialInsightsSection({
  onFilterDivision,
  onOpenRfq,
}: EditorialInsightsSectionProps) {
  const [activeArticle, setActiveArticle] = useState<EditorialArticle | null>(null);
  const [featuredPhotoIdx, setFeaturedPhotoIdx] = useState(0);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeArticle]);

  const featured = EDITORIAL_ARTICLES[0];
  const secondary = EDITORIAL_ARTICLES.slice(1);

  if (!featured) return null;

  const activeFeaturedPhoto = featured.gallery[featuredPhotoIdx] ?? featured.gallery[0]!;

  return (
    <section
      id="insights"
      aria-labelledby="editorial-insights-heading"
      className="border-b border-zinc-200 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                06 · VTGS Factory Engineering, Trade Exhibitions &amp; B2B PPE Programs
              </p>
              <h2
                id="editorial-insights-heading"
                className="mt-1 text-2xl font-black uppercase tracking-tight text-zinc-950 sm:text-3xl"
              >
                Inside Our Automated Plant &amp; Global B2B PPE Insights (6 Programs)
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-900 bg-zinc-950 px-4 py-2.5 font-mono text-xs font-extrabold uppercase tracking-wider text-white transition hover:border-[#FF5500] hover:bg-[#FF5500]"
              >
                <span>View All 6 SEO Reports Hub</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Program 01: Featured Lead Factory QC Story with Live 4-Photo Studio Switcher */}
        <ScrollReveal>
          <article className="group overflow-hidden rounded-2xl border border-zinc-200 bg-[#0F1218] text-white shadow-sm transition duration-300 hover:border-[#FF5500] hover:shadow-xl">
            <div className="grid lg:grid-cols-12">
              <div className="flex flex-col justify-between bg-[#090B0F] lg:col-span-7">
                <div className="relative overflow-hidden">
                  <Link
                    href={`/insights/${featured.id}`}
                    aria-label={`Read full engineering report: ${featured.title}`}
                    className="block aspect-16/10 w-full overflow-hidden"
                  >
                    <img
                      src={activeFeaturedPhoto.url}
                      alt={activeFeaturedPhoto.alt}
                      width={1440}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-103"
                    />
                  </Link>
                  <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-xs bg-[#FF5500] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                    {featured.programCode} · {featured.gallery.length} STUDIO PHOTOS
                  </span>
                  <span className="pointer-events-none absolute right-3.5 bottom-3.5 rounded bg-zinc-950/85 px-2.5 py-1 font-mono text-[10px] font-bold text-zinc-200 backdrop-blur-xs">
                    {activeFeaturedPhoto.locationTag}
                  </span>
                </div>

                {/* Live 4-Photo Factory Filmstrip Switcher */}
                <div className="grid grid-cols-4 gap-2 border-t border-zinc-800 bg-[#0B0D11] p-3">
                  {featured.gallery.map((photo, idx) => {
                    const selected = idx === featuredPhotoIdx;
                    return (
                      <button
                        key={photo.url}
                        type="button"
                        onClick={() => setFeaturedPhotoIdx(idx)}
                        aria-label={`Preview factory photo ${idx + 1}: ${photo.locationTag}`}
                        className={`overflow-hidden rounded border transition ${
                          selected
                            ? "border-[#FF5500] ring-1 ring-[#FF5500]"
                            : "border-zinc-800 opacity-70 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={photo.url}
                          alt={photo.alt}
                          width={320}
                          height={200}
                          loading="lazy"
                          decoding="async"
                          className="aspect-16/10 w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-zinc-400">
                    <span>{featured.dateLabel}</span>
                    <span aria-hidden="true" className="text-[#FF5500]">
                      ·
                    </span>
                    <span>{featured.readTime}</span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-black leading-snug tracking-tight text-white transition group-hover:text-orange-300 sm:text-2xl">
                    <Link href={`/insights/${featured.id}`} className="focus:outline-none">
                      {featured.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {featured.excerpt}
                  </p>

                  <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-zinc-800 pt-4">
                    {featured.specMetrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded border border-zinc-800/90 bg-zinc-900/70 px-2.5 py-2"
                      >
                        <dt className="font-mono text-[9px] font-bold uppercase tracking-wider text-zinc-400">
                          {m.label}
                        </dt>
                        <dd className="mt-0.5 font-mono text-xs font-extrabold text-white">
                          {m.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <ul className="mt-4 space-y-1.5 border-t border-zinc-800 pt-3.5 text-xs text-zinc-300">
                    {featured.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 bg-[#FF5500]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
                  <Link
                    href={`/insights/${featured.id}`}
                    className="inline-flex items-center gap-2 rounded bg-[#FF5500] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-orange-500"
                  >
                    <span>Read Full Report</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(featured)}
                    className="rounded border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 font-mono text-[11px] font-bold text-zinc-200 transition hover:border-white hover:text-white"
                  >
                    Quick Gallery ({featured.gallery.length})
                  </button>
                </div>
              </div>
            </div>
          </article>
        </ScrollReveal>

        {/* Programs 02–06: 5 Multi-Photo Factory & Trade Exhibition SEO Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {secondary.map((article, idx) => (
            <ScrollReveal key={article.id} delayMs={idx * 75}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-[#F8F9FA] shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-zinc-950 hover:bg-white hover:shadow-xl">
                <div>
                  <div className="h-0.5 w-full origin-left scale-x-0 bg-[#FF5500] transition-transform duration-300 group-hover:scale-x-100" />
                  <Link
                    href={`/insights/${article.id}`}
                    aria-label={`Read report: ${article.title}`}
                    className="relative block aspect-16/10 w-full overflow-hidden bg-zinc-900 focus:outline-none"
                  >
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      width={1440}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-xs bg-zinc-950/90 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white">
                      {article.programCode}
                    </span>
                    <span className="absolute right-2.5 bottom-2.5 rounded bg-[#FF5500] px-2 py-0.5 font-mono text-[10px] font-extrabold text-white shadow-xs">
                      {article.gallery.length} PHOTOS
                    </span>
                  </Link>

                  {/* Mini 4-Photo Studio Strip */}
                  <div className="grid grid-cols-4 gap-1 border-b border-zinc-200 bg-zinc-950 p-1.5">
                    {article.gallery.map((g) => (
                      <button
                        key={g.url}
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        aria-label={`Inspect photo gallery for ${article.title}`}
                        className="overflow-hidden rounded-xs opacity-85 transition hover:opacity-100"
                      >
                        <img
                          src={g.url}
                          alt={g.alt}
                          width={240}
                          height={150}
                          loading="lazy"
                          decoding="async"
                          className="aspect-16/10 w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold text-zinc-500">
                      <span className="truncate">{article.dateLabel}</span>
                      <span className="shrink-0">{article.readTime}</span>
                    </div>

                    <h3 className="mt-2 line-clamp-2 text-base font-black leading-snug text-zinc-950 transition group-hover:text-[#FF5500]">
                      <Link href={`/insights/${article.id}`} className="focus:outline-none">
                        {article.title}
                      </Link>
                    </h3>

                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-600">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-200/90 bg-white px-5 py-3">
                  <Link
                    href={`/insights/${article.id}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-[#FF5500] transition group-hover:translate-x-0.5 hover:text-zinc-950"
                  >
                    <span>Full Article</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="font-mono text-[10px] font-bold text-zinc-600 hover:text-[#FF5500] hover:underline"
                    >
                      Quick View
                    </button>
                    <button
                      type="button"
                      onClick={() => onFilterDivision(article.targetCategory)}
                      className="font-mono text-[10px] font-bold text-zinc-500 hover:text-zinc-950 hover:underline"
                    >
                      {CATEGORY_META[article.targetCategory].shortLabel}
                    </button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}

          {/* 6th Grid Slot: Direct Factory Audit & Custom OEM RFQ Callout Card */}
          <ScrollReveal delayMs={380}>
            <div className="flex h-full flex-col justify-between rounded-xl border-2 border-zinc-900 bg-[#0B0D11] p-6 text-white shadow-md">
              <div className="space-y-3">
                <span className="inline-block rounded-xs bg-[#FF5500] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white">
                  VTGS PLANT · DISTRICT 12, HCMC
                </span>
                <h3 className="text-xl font-black leading-snug text-white">
                  Schedule a Factory Audit or Request Your 7-Day WORKX® Counter-Sample
                </h3>
                <p className="text-xs leading-relaxed text-zinc-300">
                  All 6 technical programs above operate under one roof at VINATEX VN CO., LTD.
                  (1622/1A3 Do Muoi, District 12, Ho Chi Minh City)—22 km from Cat Lai Port (VNCLI).
                </p>
                <ul className="space-y-1.5 border-t border-zinc-800 pt-3 font-mono text-[11px] text-zinc-300">
                  <li>· Unified MOQ: 300pcs / SKU (Mixed Sizes)</li>
                  <li>· 100% Hashima Conveyor Needle Detection</li>
                  <li>· 32 TH- Functional Fabrics &amp; 111 WORKX® SKUs</li>
                  <li>· EUR.1 (EU) · VJEPA (JP) · Form B (US)</li>
                </ul>
              </div>

              <div className="mt-6 space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenRfq}
                  className="w-full rounded-lg bg-[#FF5500] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-orange-500"
                >
                  Request Official B2B Quotation →
                </button>
                <Link
                  href="/insights"
                  className="block w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-center font-mono text-[11px] font-bold text-zinc-200 transition hover:border-white hover:text-white"
                >
                  Open All 6 SEO Articles &amp; Photo Archives
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Multi-Photo Editorial Quick-Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-zinc-950/80 p-3 backdrop-blur-xs sm:p-6 lg:p-10"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
        >
          <div className="my-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-zinc-800 bg-[#0B0D11] px-5 py-3.5 text-white sm:px-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-xs bg-[#FF5500] px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white">
                  {activeArticle.programCode}
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  {activeArticle.dateLabel} · {activeArticle.readTime}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-1 text-sm font-bold text-zinc-300 hover:bg-zinc-800 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6 p-5 sm:p-8">
              <InsightArticleGallery
                key={activeArticle.id}
                gallery={activeArticle.gallery}
                title={activeArticle.title}
              />

              <h3 className="text-xl font-black leading-snug text-zinc-950 sm:text-2xl">
                {activeArticle.title}
              </h3>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {activeArticle.specMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5"
                  >
                    <p className="font-mono text-[10px] font-bold uppercase text-zinc-500">
                      {m.label}
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-extrabold text-zinc-950">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-orange-200 bg-orange-50/60 p-4">
                <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#FF5500]">
                  KEY B2B PROCUREMENT HIGHLIGHTS
                </p>
                <ul className="mt-2 space-y-1.5 text-xs font-semibold text-zinc-800">
                  {activeArticle.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 bg-[#FF5500]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-zinc-700">
                {activeArticle.sections.map((sec) => (
                  <div key={sec.heading} className="space-y-2">
                    <h4 className="text-base font-black text-zinc-950">{sec.heading}</h4>
                    {sec.paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href={`/insights/${activeArticle.id}`}
                    onClick={() => setActiveArticle(null)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FF5500] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-orange-500"
                  >
                    <span>Open Dedicated Article URL</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      const cat = activeArticle.targetCategory;
                      setActiveArticle(null);
                      onFilterDivision(cat);
                    }}
                    className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-zinc-800"
                  >
                    <span>
                      {CATEGORY_META[activeArticle.targetCategory].shortLabel} (MOQ: 300pcs)
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActiveArticle(null);
                    onOpenRfq();
                  }}
                  className="rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-xs font-bold text-zinc-800 transition hover:border-zinc-950"
                >
                  Request Official B2B Quotation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
