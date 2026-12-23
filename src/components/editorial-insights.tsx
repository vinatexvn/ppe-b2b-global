"use client";

import type { PpeCategory } from "@/data/ppe-schema";
import { useEffect, useState } from "react";
import { EDITORIAL_ARTICLES, type EditorialArticle } from "./brand-content";
import { CATEGORY_META } from "./format";
import { ScrollReveal } from "./mascot-motion";

interface EditorialInsightsSectionProps {
  readonly onFilterDivision: (category: PpeCategory) => void;
  readonly onOpenRfq: () => void;
}

/**
 * MASCOT Workwear-style "Field Insights, Trade Exhibitions & B2B Content" magazine section.
 * Uses real exhibition photography from /images/editorial/ (Triển Lãm) strictly for editorial stories,
 * never as product SKU thumbnails.
 */
export function EditorialInsightsSection({
  onFilterDivision,
  onOpenRfq,
}: EditorialInsightsSectionProps) {
  const [activeArticle, setActiveArticle] = useState<EditorialArticle | null>(null);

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

  return (
    <section
      id="insights"
      aria-labelledby="editorial-insights-heading"
      className="border-b border-zinc-200 bg-white py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                06 · Trade Exhibitions, Field Reports &amp; B2B Knowledge
              </p>
              <h2
                id="editorial-insights-heading"
                className="mt-1 text-2xl font-black uppercase tracking-tight text-zinc-950 sm:text-3xl"
              >
                VTGS × WORKX® Exhibition Stories &amp; Technical Insights
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-zinc-600">
              Live dispatches from international trade exhibitions, European buyer garment
              inspections, and our Ho Chi Minh City textile &amp; manufacturing desk.
            </p>
          </div>
        </ScrollReveal>

        {/* Featured Lead Exhibition Story (MASCOT Magazine Split Layout) */}
        <ScrollReveal>
          <article className="group overflow-hidden rounded-2xl border border-zinc-200 bg-[#0F1218] text-white shadow-sm transition duration-300 hover:border-[#FF5500] hover:shadow-xl">
            <div className="grid lg:grid-cols-12">
              <div className="relative overflow-hidden lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setActiveArticle(featured)}
                  aria-label={`Read full article: ${featured.title}`}
                  className="block h-full w-full text-left focus:outline-none"
                >
                  <img
                    src={featured.image}
                    alt={featured.imageAlt}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="aspect-16/10 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  />
                </button>
                <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-xs bg-[#FF5500] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                  FEATURED REPORT · {featured.badge}
                </span>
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
                    <button
                      type="button"
                      onClick={() => setActiveArticle(featured)}
                      className="text-left focus:outline-none"
                    >
                      {featured.title}
                    </button>
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {featured.excerpt}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-zinc-800 pt-3.5 text-xs text-zinc-300">
                    {featured.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 bg-[#FF5500]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(featured)}
                    className="inline-flex items-center gap-2 rounded bg-[#FF5500] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-orange-500"
                  >
                    <span>Read Full Article</span>
                    <span aria-hidden="true">→</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onFilterDivision(featured.targetCategory)}
                    className="rounded border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 font-mono text-[11px] font-bold text-zinc-200 transition hover:border-white hover:text-white"
                  >
                    View {CATEGORY_META[featured.targetCategory].label}
                  </button>
                </div>
              </div>
            </div>
          </article>
        </ScrollReveal>

        {/* 3 Secondary Editorial Content Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {secondary.map((article, idx) => (
            <ScrollReveal key={article.id} delayMs={idx * 90}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-[#F8F9FA] shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-zinc-950 hover:bg-white hover:shadow-xl">
                <div>
                  <div className="h-0.5 w-full origin-left scale-x-0 bg-[#FF5500] transition-transform duration-300 group-hover:scale-x-100" />
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    aria-label={`Read article: ${article.title}`}
                    className="relative block aspect-16/10 w-full overflow-hidden bg-zinc-900 text-left focus:outline-none"
                  >
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      width={1200}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-xs bg-zinc-950/90 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white">
                      {article.badge}
                    </span>
                  </button>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold text-zinc-500">
                      <span>{article.dateLabel}</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="mt-2 line-clamp-2 text-base font-black leading-snug text-zinc-950 transition group-hover:text-[#FF5500]">
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="text-left focus:outline-none"
                      >
                        {article.title}
                      </button>
                    </h3>

                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-600">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-200/90 bg-white px-5 py-3">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-[#FF5500] transition group-hover:translate-x-0.5 hover:text-zinc-950"
                  >
                    <span>Read Story</span>
                    <span aria-hidden="true">→</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onFilterDivision(article.targetCategory)}
                    className="font-mono text-[10px] font-bold text-zinc-500 hover:text-zinc-950 hover:underline"
                  >
                    {CATEGORY_META[article.targetCategory].shortLabel} SKUs
                  </button>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Full Editorial Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-zinc-950/75 p-3 backdrop-blur-xs sm:p-6 lg:p-10"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
        >
          <div className="my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-zinc-800 bg-[#0B0D11] px-5 py-3.5 text-white sm:px-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-xs bg-[#FF5500] px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white">
                  {activeArticle.badge}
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

            <div className="aspect-16/10 w-full overflow-hidden bg-zinc-950">
              <img
                src={activeArticle.image}
                alt={activeArticle.imageAlt}
                width={1200}
                height={750}
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-4 p-6 sm:p-8">
              <h3 className="text-xl font-black leading-snug text-zinc-950 sm:text-2xl">
                {activeArticle.title}
              </h3>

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

              <div className="space-y-3 text-sm leading-relaxed text-zinc-700">
                {activeArticle.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    const cat = activeArticle.targetCategory;
                    setActiveArticle(null);
                    onFilterDivision(cat);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#FF5500]"
                >
                  <span>
                    Browse {CATEGORY_META[activeArticle.targetCategory].label} (MOQ: 300pcs)
                  </span>
                  <span aria-hidden="true">→</span>
                </button>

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
