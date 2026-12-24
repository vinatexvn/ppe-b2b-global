"use client";

import { findSku, type PpeCategory, type PpeSku } from "@/data/ppe-schema";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  EDITORIAL_ARTICLES,
  findEditorialArticleBySlug,
  type EditorialGalleryItem,
} from "./brand-content";
import { formatUom } from "./format";
import { useLanguage } from "./i18n/language-context";
import { ScrollReveal } from "./mascot-motion";
import { useRfq } from "./rfq-context";
import { CATEGORY_SLUG_BY_KEY, findStandardSeoBySlug } from "./seo";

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
  const { ui } = useLanguage();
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
              {ui.insights.plateWord} {String(activeIdx + 1).padStart(2, "0")}/
              {String(gallery.length).padStart(2, "0")} · {current.locationTag}
            </span>
          </span>
          <span className="font-mono text-[10px] text-zinc-400">
            {ui.insights.studioArchiveTag}
          </span>
        </div>
        <p className="border-t border-zinc-800/80 bg-[#0B0D11] px-4 py-2.5 text-xs leading-relaxed text-zinc-300">
          {current.caption}
        </p>
      </div>

      {gallery.length > 1 && (
        <div
          role="tablist"
          aria-label={title}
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
  const { ui } = useLanguage();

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
            {ui.insights.dockEyebrow}
          </p>
          <h3 className="text-xl font-black tracking-tight text-white sm:text-2xl">
            {ui.insights.dockHeading}
          </h3>
          <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
            {ui.insights.dockBody}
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
                ? ui.insights.quoteFeaturedBtn
                : ui.insights.openRfqDrawerBtn}
            </span>
            <span aria-hidden="true">→</span>
          </button>

          <Link
            href={`/categories/${categorySlug}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 font-mono text-xs font-bold text-zinc-200 transition hover:border-white hover:text-white"
          >
            <span>
              {ui.insights.browseCategoryPrefix} {categoryLabel}
            </span>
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
 */
export function EditorialInsightsSection({
  onFilterDivision,
  onOpenRfq,
}: EditorialInsightsSectionProps) {
  const { ui, categoryMeta, localizeArticle } = useLanguage();
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const [featuredPhotoIdx, setFeaturedPhotoIdx] = useState(0);

  useEffect(() => {
    if (!activeArticleId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticleId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeArticleId]);

  const localizedArticles = EDITORIAL_ARTICLES.map((a) => localizeArticle(a));
  const featured = localizedArticles[0];
  const secondary = localizedArticles.slice(1);
  const activeArticle = activeArticleId
    ? localizedArticles.find((a) => a.id === activeArticleId) ?? null
    : null;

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
                {ui.insights.sectionEyebrow}
              </p>
              <h2
                id="editorial-insights-heading"
                className="mt-1 text-2xl font-black uppercase tracking-tight text-zinc-950 sm:text-3xl"
              >
                {ui.insights.sectionHeading}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-900 bg-zinc-950 px-4 py-2.5 font-mono text-xs font-extrabold uppercase tracking-wider text-white transition hover:border-[#FF5500] hover:bg-[#FF5500]"
              >
                <span>{ui.insights.viewAllHubBtn}</span>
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
                    aria-label={featured.title}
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
                    {featured.programCode} · {featured.gallery.length}{" "}
                    {ui.insights.studioPhotosWord}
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
                        aria-label={`${idx + 1}: ${photo.locationTag}`}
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
                    <span>{ui.insights.readFullReportBtn}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveArticleId(featured.id)}
                    className="rounded border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 font-mono text-[11px] font-bold text-zinc-200 transition hover:border-white hover:text-white"
                  >
                    {ui.insights.quickGalleryBtn} ({featured.gallery.length})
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
                    aria-label={article.title}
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
                      {article.gallery.length} {ui.insights.photosWord}
                    </span>
                  </Link>

                  {/* Mini 4-Photo Studio Strip */}
                  <div className="grid grid-cols-4 gap-1 border-b border-zinc-200 bg-zinc-950 p-1.5">
                    {article.gallery.map((g) => (
                      <button
                        key={g.url}
                        type="button"
                        onClick={() => setActiveArticleId(article.id)}
                        aria-label={article.title}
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
                    <span>{ui.insights.fullArticleBtn}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveArticleId(article.id)}
                      className="font-mono text-[10px] font-bold text-zinc-600 hover:text-[#FF5500] hover:underline"
                    >
                      {ui.insights.quickViewBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => onFilterDivision(article.targetCategory)}
                      className="font-mono text-[10px] font-bold text-zinc-500 hover:text-zinc-950 hover:underline"
                    >
                      {categoryMeta[article.targetCategory].shortLabel}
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
                  {ui.insights.auditCardBadge}
                </span>
                <h3 className="text-xl font-black leading-snug text-white">
                  {ui.insights.auditCardHeading}
                </h3>
                <p className="text-xs leading-relaxed text-zinc-300">
                  {ui.insights.auditCardBody}
                </p>
                <ul className="space-y-1.5 border-t border-zinc-800 pt-3 font-mono text-[11px] text-zinc-300">
                  {ui.insights.auditBullets.map((b) => (
                    <li key={b}>· {b}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenRfq}
                  className="w-full rounded-lg bg-[#FF5500] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-orange-500"
                >
                  {ui.insights.requestOfficialQuoteBtn}
                </button>
                <Link
                  href="/insights"
                  className="block w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-center font-mono text-[11px] font-bold text-zinc-200 transition hover:border-white hover:text-white"
                >
                  {ui.insights.openAllArticlesBtn}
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
            if (e.target === e.currentTarget) setActiveArticleId(null);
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
                onClick={() => setActiveArticleId(null)}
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
                  {ui.insights.modalHighlightsHeading}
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
                    onClick={() => setActiveArticleId(null)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FF5500] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-orange-500"
                  >
                    <span>{ui.insights.openDedicatedUrlBtn}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      const cat = activeArticle.targetCategory;
                      setActiveArticleId(null);
                      onFilterDivision(cat);
                    }}
                    className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-zinc-800"
                  >
                    <span>
                      {categoryMeta[activeArticle.targetCategory].shortLabel} (MOQ: 300pcs)
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActiveArticleId(null);
                    onOpenRfq();
                  }}
                  className="rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-xs font-bold text-zinc-800 transition hover:border-zinc-950"
                >
                  {ui.insights.requestOfficialQuoteBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/**
 * Client-localized inner view for /insights hub page so switching languages translates all 6 articles live.
 */
export function InsightsHubClient() {
  const { ui, categoryMeta, localizeArticle } = useLanguage();
  const articles = EDITORIAL_ARTICLES.map((a) => localizeArticle(a));
  const totalPhotos = EDITORIAL_ARTICLES.reduce((acc, a) => acc + a.gallery.length, 0);

  return (
    <>
      {/* Industrial Hero Header */}
      <section className="border-b border-zinc-800 bg-[#0B0D11] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 font-mono text-xs text-zinc-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition hover:text-[#FF5500]">
                  {ui.nav.homeBreadcrumb}
                </Link>
              </li>
              <li aria-hidden="true" className="text-zinc-600">
                /
              </li>
              <li className="font-bold text-white">{ui.insights.hubBreadcrumb}</li>
            </ol>
          </nav>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-3 lg:col-span-8">
              <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                {ui.insights.hubEyebrow}
              </p>
              <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                {ui.insights.hubHeading}
              </h1>
              <p className="max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                {ui.insights.hubLead}
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-3 rounded-xl border border-zinc-800 bg-zinc-900/80 p-4 font-mono lg:col-span-4">
              <div>
                <dt className="text-[10px] font-bold uppercase text-zinc-400">
                  {ui.insights.statPrograms}
                </dt>
                <dd className="mt-1 text-xl font-black text-white">{articles.length}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase text-zinc-400">
                  {ui.insights.statPhotos}
                </dt>
                <dd className="mt-1 text-xl font-black text-[#FF5500]">{totalPhotos}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase text-zinc-400">
                  {ui.insights.statMoq}
                </dt>
                <dd className="mt-1 text-sm font-black text-emerald-400 sm:text-base">300pcs</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 6 Comprehensive Multi-Photo B2B Program Articles */}
      <section className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {articles.map((article) => {
            const catMeta = categoryMeta[article.targetCategory];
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
                          aria-label={`${article.title} — ${ui.insights.plateWord} ${gIdx + 1}`}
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
                        <span>{ui.insights.readFullReportBtn}</span>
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
          categoryLabel={`140 WORKX® ${ui.filter.skus}`}
          categorySlug="protective-clothing"
        />
      </section>
    </>
  );
}

/**
 * Client-localized inner view for /insights/[slug] detail page so switching languages translates the full article live.
 */
export function InsightDetailClient({ slug }: { readonly slug: string }) {
  const { ui, categoryMeta, localizeArticle, localizeProduct } = useLanguage();
  const baseArticle = findEditorialArticleBySlug(slug);
  if (!baseArticle) return null;

  const article = localizeArticle(baseArticle);
  const catMeta = categoryMeta[article.targetCategory];
  const catSlug = CATEGORY_SLUG_BY_KEY[article.targetCategory];

  const relatedProducts: PpeSku[] = article.relatedSkus
    .map((code) => findSku(code))
    .filter((item): item is PpeSku => item !== undefined);

  const relatedStandards = article.relatedStandardSlugs
    .map((s) => findStandardSeoBySlug(s))
    .filter((s): s is NonNullable<typeof s> => s !== undefined);

  const otherArticles = EDITORIAL_ARTICLES.filter((a) => a.id !== article.id).map((a) =>
    localizeArticle(a),
  );

  return (
    <>
      {/* Article Dark Engineering Header */}
      <header className="border-b border-zinc-800 bg-[#0B0D11] py-10 text-white sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 font-mono text-xs text-zinc-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition hover:text-[#FF5500]">
                  {ui.nav.homeBreadcrumb}
                </Link>
              </li>
              <li aria-hidden="true" className="text-zinc-600">
                /
              </li>
              <li>
                <Link href="/insights" className="transition hover:text-[#FF5500]">
                  {ui.insights.hubBreadcrumb}
                </Link>
              </li>
              <li aria-hidden="true" className="text-zinc-600">
                /
              </li>
              <li className="font-bold text-zinc-200">{article.programCode}</li>
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-xs bg-[#FF5500] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white">
              {article.programCode}
            </span>
            <span className="rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-zinc-300">
              {article.badge}
            </span>
            <span className="font-mono text-xs text-zinc-400">
              {article.dateLabel} · {article.readTime}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-black leading-tight tracking-tight text-white sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            {article.excerpt}
          </p>

          {/* 4-Column Engineering Telemetry Strip */}
          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {article.specMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3.5 py-3"
              >
                <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  {metric.label}
                </dt>
                <dd className="mt-1 font-mono text-xs font-extrabold text-white sm:text-sm">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Main Article Body + Sidebar */}
      <div className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {/* Interactive 4-Photo Studio Factory & Exhibition Gallery */}
        <section aria-label={article.title}>
          <InsightArticleGallery gallery={article.gallery} title={article.title} />
        </section>

        {/* Executive B2B Procurement Summary Box */}
        <section className="rounded-2xl border border-orange-200 bg-white p-6 shadow-2xs sm:p-8">
          <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
            {ui.insights.takeawaysHeading}
          </p>
          <ul className="mt-3 grid gap-2.5 text-sm font-semibold text-zinc-800 sm:grid-cols-2">
            {article.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 bg-[#FF5500]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Editorial H2 Sections Paired with Inline Crawl-Indexed Studio Photo Plates */}
        <article className="space-y-10 rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xs sm:p-10">
          {article.sections.map((section, idx) => {
            const inlinePhoto = article.gallery[idx + 1];
            return (
              <section key={section.heading} className="space-y-4">
                <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#FF5500]">
                  <span>
                    {ui.insights.sectionWord} 0{idx + 1}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{ui.insights.technicalReportTag}</span>
                </div>
                <h2 className="text-xl font-black tracking-tight text-zinc-950 sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="space-y-3.5 text-sm leading-relaxed text-zinc-700 sm:text-base">
                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>

                {inlinePhoto && (
                  <figure className="mt-5 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950">
                    <img
                      src={inlinePhoto.url}
                      alt={inlinePhoto.alt}
                      width={1440}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className="aspect-16/10 w-full object-cover"
                    />
                    <figcaption className="flex flex-col gap-1 border-t border-zinc-800 bg-[#0F1218] px-4 py-3 text-xs text-zinc-300 sm:flex-row sm:items-center sm:justify-between">
                      <span>{inlinePhoto.caption}</span>
                      <span className="shrink-0 font-mono text-[10px] font-bold text-[#FF5500]">
                        {inlinePhoto.locationTag}
                      </span>
                    </figcaption>
                  </figure>
                )}
              </section>
            );
          })}

          {/* Internal SEO Links: Compliance Standards & Division Hub */}
          <div className="border-t border-zinc-200 pt-6">
            <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-zinc-500">
              {ui.insights.relatedStandardsDivisions}
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <Link
                href={`/categories/${catSlug}`}
                className="rounded-lg bg-zinc-950 px-3.5 py-2 font-mono text-xs font-bold text-white transition hover:bg-[#FF5500]"
              >
                {catMeta.label}{" "}
                {ui.insights.divisionSuffix ? `${ui.insights.divisionSuffix} ` : ""}→
              </Link>
              {relatedStandards.map((std) => (
                <Link
                  key={std.slug}
                  href={`/standards/${std.slug}`}
                  className="rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 py-2 font-mono text-xs font-bold text-zinc-800 transition hover:border-[#FF5500] hover:text-[#FF5500]"
                >
                  {std.codeLabel} {ui.insights.complianceHubSuffix} →
                </Link>
              ))}
            </div>
          </div>
        </article>

        {/* Related Studio-Certified WORKX® SKUs (MOQ: 300pcs, Zero Price Exposure) */}
        {relatedProducts.length > 0 && (
          <section aria-labelledby="related-skus-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                  {ui.insights.featuredModelsEyebrow}
                </p>
                <h2
                  id="related-skus-heading"
                  className="text-xl font-black uppercase tracking-tight text-zinc-950 sm:text-2xl"
                >
                  {ui.insights.featuredModelsHeading}
                </h2>
              </div>
              <Link
                href={`/categories/${catSlug}`}
                className="font-mono text-xs font-bold text-zinc-700 hover:text-[#FF5500] hover:underline"
              >
                {ui.insights.viewAllPrefix} {catMeta.label} →
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {relatedProducts.map((product) => {
                const loc = localizeProduct(product);
                return (
                  <Link
                    key={product.sku}
                    href={`/products/${encodeURIComponent(product.sku)}`}
                    className="group flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-white p-4 shadow-2xs transition hover:-translate-y-0.5 hover:border-zinc-950 hover:shadow-lg"
                  >
                    <div>
                      <div className="aspect-square w-full overflow-hidden rounded-lg bg-zinc-50 p-2">
                        <img
                          src={product.images[0].url}
                          alt={loc.name}
                          width={600}
                          height={600}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-3 font-mono text-xs font-extrabold text-[#FF5500]">
                        {product.sku}
                      </p>
                      <h3 className="mt-1 line-clamp-2 text-sm font-black text-zinc-950 group-hover:text-[#FF5500]">
                        {loc.name}
                      </h3>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-2.5 font-mono text-[11px] font-bold text-zinc-700">
                      <span>
                        MOQ: {product.moq}
                        {formatUom(product.uom, product.moq)}
                      </span>
                      <span className="text-[#FF5500]">{ui.insights.specPdfShort}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Direct Factory B2B RFQ CTA */}
        <InsightRfqActionDock
          relatedSkus={article.relatedSkus}
          categoryLabel={catMeta.label}
          categorySlug={catSlug}
        />

        {/* Cross-Links to Other 5 Factory & Exhibition SEO Reports */}
        <section aria-labelledby="more-programs-heading" className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h2
              id="more-programs-heading"
              className="text-lg font-black uppercase tracking-tight text-zinc-950 sm:text-xl"
            >
              {ui.insights.moreProgramsHeading}
            </h2>
            <Link
              href="/insights"
              className="font-mono text-xs font-bold text-[#FF5500] hover:underline"
            >
              {ui.insights.allProgramsLink}
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherArticles.map((other) => (
              <Link
                key={other.id}
                href={`/insights/${other.id}`}
                className="group overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xs transition hover:border-zinc-950 hover:shadow-md"
              >
                <div className="aspect-16/10 w-full overflow-hidden bg-zinc-900">
                  <img
                    src={other.image}
                    alt={other.imageAlt}
                    width={720}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] font-extrabold uppercase text-[#FF5500]">
                    {other.programCode} · {other.gallery.length} {ui.insights.photosWord}
                  </p>
                  <h3 className="mt-1 line-clamp-2 text-sm font-black text-zinc-950 group-hover:text-[#FF5500]">
                    {other.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
