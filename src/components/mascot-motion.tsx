"use client";

import { findSku, type PpeCategory } from "@/data/ppe-schema";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { HERO_MOTION_SLIDES } from "./brand-content";
import { useLanguage } from "./i18n/language-context";

interface ScrollRevealProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delayMs?: number;
}

/**
 * MASCOT-style scroll-triggered entrance wrapper using IntersectionObserver
 * with an automatic safety fallback so content is never stranded invisible.
 */
export function ScrollReveal({ children, className = "", delayMs = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      setVisible(true);
      return;
    }

    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(node);
    const safetyTimer = window.setTimeout(() => setVisible(true), 1800);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`mascot-reveal ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

interface AnimatedCounterProps {
  readonly value: number;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly durationMs?: number;
}

/**
 * Smooth cubic-out numeric telemetry counter triggered once on viewport entry.
 */
export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  durationMs = 1100,
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || hasAnimated.current) return;
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplayValue(value);
      return;
    }

    const startAnimation = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;
      const startTs = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - startTs) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.round(eased * value));
        if (progress < 1) {
          window.requestAnimationFrame(tick);
        } else {
          setDisplayValue(value);
        }
      };
      setDisplayValue(0);
      window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, durationMs]);

  return (
    <span ref={spanRef}>
      {prefix}
      {displayValue.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/**
 * Continuous infinite compliance & factory engineering marquee inspired by MASCOT Workwear.
 */
export function MascotComplianceMarquee() {
  const { ui } = useLanguage();
  const marqueeItems = ui.hero.marqueeItems;

  return (
    <div className="relative w-full max-w-full overflow-hidden overflow-x-clip border-t border-zinc-800/95 bg-[#06070A] py-2.5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#06070A] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#06070A] to-transparent" />

      <div className="animate-mascot-marquee font-mono text-[11px] font-bold tracking-wider text-zinc-300">
        {[0, 1].map((trackIdx) => (
          <div
            key={trackIdx}
            aria-hidden={trackIdx === 1 ? "true" : undefined}
            className="flex shrink-0 items-center gap-7 pr-7"
          >
            {marqueeItems.map((item) => (
              <span key={`${trackIdx}-${item}`} className="inline-flex items-center gap-2.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#FF5500]" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

interface MascotHeroStageProps {
  readonly catalogueCount: number;
  readonly footwearCount: number;
  readonly onJumpCategory: (category: PpeCategory | "ALL") => void;
  readonly onOpenDetail: (sku: string) => void;
  readonly onOpenRfq: () => void;
}

const SLIDE_INTERVAL_MS = 6500;

/**
 * MASCOT Workwear-inspired kinetic dark-carbon hero stage with 4 auto-advancing engineering slides,
 * live progress indicator tabs, Ken-Burns studio spotlight motion, and animated factory KPIs.
 */
export function MascotHeroStage({
  catalogueCount,
  footwearCount,
  onJumpCategory,
  onOpenDetail,
  onOpenRfq,
}: MascotHeroStageProps) {
  const { ui, categoryMeta, localizeProduct } = useLanguage();
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % HERO_MOTION_SLIDES.length);
      setCycleKey((k) => k + 1);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [isPaused, activeSlideIdx]);

  const selectSlide = (idx: number) => {
    setActiveSlideIdx(idx);
    setCycleKey((k) => k + 1);
  };

  const slide = HERO_MOTION_SLIDES[activeSlideIdx] ?? HERO_MOTION_SLIDES[0]!;
  const slideCopy = ui.hero.slides[activeSlideIdx] ?? ui.hero.slides[0];
  const primaryProduct = findSku(slide.primarySku);
  const secondaryA = findSku(slide.secondarySkus[0]);
  const secondaryB = findSku(slide.secondarySkus[1]);
  const activeCatLabel = categoryMeta[slide.targetCategory].shortLabel;
  const primaryLocalized = primaryProduct ? localizeProduct(primaryProduct) : null;

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="bg-industrial-grid relative w-full max-w-full overflow-hidden overflow-x-clip border-b border-zinc-800 bg-[#0B0D11] text-white"
    >
      {/* Top Industrial Accent Ribbon + Animated Blueprint Light Sweep */}
      <div className="h-1 w-full bg-gradient-to-r from-[#FF5500] via-amber-400 to-[#FF5500]" />
      <div
        aria-hidden="true"
        className="animate-mascot-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FF5500]/[0.04] to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-6 sm:px-6 sm:pt-12 sm:pb-8 lg:px-8 lg:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Cols: Brand Headline (Single H1) + Slide-Synced Engineering Narrative */}
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded border border-zinc-800 bg-zinc-900/90 px-3 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5500] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF5500]" />
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-orange-400">
                {ui.hero.eyebrow}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black uppercase tracking-tight text-white sm:text-5xl lg:leading-[1.05]">
              {ui.hero.h1Before} <span className="text-[#FF5500]">{ui.hero.h1Accent}</span>
              {ui.hero.h1After ? ` ${ui.hero.h1After}` : ""}
            </h1>

            {/* Dynamic Slide-Synced Focus Banner */}
            <div
              key={`text-${slide.id}-${cycleKey}`}
              className="animate-mascot-text mt-4 rounded-lg border-l-4 border-[#FF5500] bg-zinc-900/80 p-3.5 sm:p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#FF5500]">
                  {ui.hero.slideLabel} {slide.indexLabel} / 04 · {slideCopy.eyebrow}
                </span>
                <span className="rounded bg-zinc-950 px-2 py-0.5 font-mono text-[10px] font-bold text-zinc-300 ring-1 ring-zinc-800">
                  {slide.telemetryTag}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-200 sm:text-sm">
                {slideCopy.summary}
              </p>
            </div>

            {/* Primary Hero CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#catalogue"
                className="group inline-flex items-center gap-2 rounded bg-[#FF5500] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-500 hover:shadow-lg sm:text-sm"
              >
                <span>{ui.hero.exploreCatalogueBtn}</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>

              <button
                type="button"
                onClick={() => onJumpCategory(slide.targetCategory)}
                className="inline-flex items-center gap-2 rounded border border-zinc-600 bg-zinc-900 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#FF5500] hover:text-[#FF5500] sm:text-sm"
              >
                <span>
                  {ui.hero.filterPrefix} {activeCatLabel} →
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenRfq}
                className="inline-flex items-center gap-2 rounded border border-zinc-700 bg-zinc-950/85 px-4 py-3 text-xs font-bold uppercase tracking-wider text-zinc-200 transition hover:border-zinc-400 hover:text-white sm:text-sm"
              >
                <span>{ui.hero.buildRfqBtn}</span>
              </button>
            </div>

            {/* 4 Animated Industrial Telemetry KPIs */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded border-l-2 border-[#FF5500] bg-zinc-900/85 px-3.5 py-2.5">
                <p className="font-mono text-lg font-black text-white sm:text-xl">
                  <AnimatedCounter value={catalogueCount} suffix=" SKUs" />
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  {footwearCount} {ui.hero.kpiShoesWord} · {catalogueCount - footwearCount}{" "}
                  {ui.hero.kpiItemsWord}
                </p>
              </div>
              <div className="rounded border-l-2 border-amber-400 bg-zinc-900/85 px-3.5 py-2.5">
                <p className="font-mono text-lg font-black text-white sm:text-xl">
                  MOQ: <AnimatedCounter value={300} suffix="pcs" />
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  {ui.hero.kpiMixSizes}
                </p>
              </div>
              <div className="rounded border-l-2 border-emerald-400 bg-zinc-900/85 px-3.5 py-2.5">
                <p className="font-mono text-lg font-black text-white sm:text-xl">
                  <AnimatedCounter value={32} suffix={ui.hero.kpiFabricsSuffix} />
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  TH- FR · ESD · 300D
                </p>
              </div>
              <div className="rounded border-l-2 border-sky-400 bg-zinc-900/85 px-3.5 py-2.5">
                <p className="font-mono text-lg font-black text-white sm:text-xl">
                  <AnimatedCounter value={100} suffix="% QC" />
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  {ui.hero.kpiQcSub}
                </p>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: MASCOT Kinetic Studio Product Stage (100% Pure Studio Assets) */}
          <div className="lg:col-span-5">
            <div
              key={`stage-${slide.id}-${cycleKey}`}
              className="animate-mascot-stage grid grid-cols-12 gap-3"
            >
              {/* Primary Flagship Spotlight Card (7 cols) */}
              {primaryProduct && primaryLocalized && (
                <button
                  type="button"
                  onClick={() => onOpenDetail(primaryProduct.sku)}
                  className="group relative col-span-7 flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-700/90 bg-[#F3F4F7] text-left shadow-2xl transition hover:border-[#FF5500]"
                >
                  <div className="flex w-full items-center justify-between bg-zinc-950 px-3 py-2 text-white">
                    <span className="truncate rounded-xs bg-[#FF5500] px-1.5 py-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wider">
                      {primaryLocalized.techBadgeLabel}
                    </span>
                    <span className="shrink-0 pl-1 font-mono text-[10px] font-bold text-zinc-400">
                      MOQ: 300pcs
                    </span>
                  </div>

                  <div className="relative aspect-square w-full overflow-hidden bg-[#F3F4F7]">
                    <img
                      src={primaryProduct.images[0].url}
                      alt={primaryLocalized.name}
                      width={1000}
                      height={1000}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="w-full border-t border-zinc-800 bg-zinc-950 p-3 text-white">
                    <p className="font-mono text-[10px] font-bold text-[#FF5500]">
                      WORKX® · {primaryProduct.sku}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs font-extrabold leading-snug text-white group-hover:text-orange-300">
                      {primaryLocalized.name} →
                    </p>
                  </div>
                </button>
              )}

              {/* Two Stacked Companion Studio Cards (5 cols) */}
              <div className="col-span-5 flex flex-col gap-3">
                {[secondaryA, secondaryB].map((item) => {
                  if (!item) return null;
                  const locItem = localizeProduct(item);
                  return (
                    <button
                      key={item.sku}
                      type="button"
                      onClick={() => onOpenDetail(item.sku)}
                      className="group flex flex-1 flex-col justify-between overflow-hidden rounded-xl border border-zinc-800 bg-[#F3F4F7] text-left shadow-lg transition hover:border-[#FF5500]"
                    >
                      <div className="relative aspect-square w-full overflow-hidden bg-[#F3F4F7]">
                        <img
                          src={item.images[0].url}
                          alt={locItem.name}
                          width={1000}
                          height={1000}
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-1.5 left-1.5 rounded-xs bg-zinc-950/90 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                          {item.sku}
                        </span>
                      </div>
                      <div className="w-full bg-zinc-950 px-2.5 py-2 text-white">
                        <p className="truncate text-[11px] font-extrabold group-hover:text-[#FF5500]">
                          {locItem.name.replace(/^VTGS\s+/, "")}
                        </p>
                        <p className="font-mono text-[9px] text-zinc-400">
                          MOQ: 300pcs · {ui.hero.specShort} →
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* MASCOT 4-Slide Interactive Progress Bar Controller */}
        <div
          role="tablist"
          aria-label="WORKX engineering showcase slides"
          className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
        >
          {HERO_MOTION_SLIDES.map((s, idx) => {
            const isActive = idx === activeSlideIdx;
            const tabCopy = ui.hero.slides[idx] ?? ui.hero.slides[0];
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectSlide(idx)}
                className={`group relative overflow-hidden rounded-lg border px-3.5 py-2.5 text-left transition ${
                  isActive
                    ? "border-[#FF5500]/80 bg-zinc-900 text-white shadow-md"
                    : "border-zinc-800/90 bg-zinc-950/70 text-zinc-400 hover:border-zinc-700 hover:bg-zinc-900/60 hover:text-zinc-200"
                }`}
              >
                {/* Animated Slide Progress Fill Bar */}
                <div className="mb-1.5 h-0.5 w-full overflow-hidden rounded-full bg-zinc-800">
                  {isActive && (
                    <div
                      key={`prog-${s.id}-${cycleKey}`}
                      className={`animate-mascot-progress h-full w-full bg-[#FF5500] ${
                        isPaused ? "animate-mascot-progress-paused" : ""
                      }`}
                    />
                  )}
                </div>
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`font-mono text-[10px] font-extrabold ${
                      isActive ? "text-[#FF5500]" : "text-zinc-500"
                    }`}
                  >
                    {s.indexLabel}
                  </span>
                  <span className="truncate font-mono text-[10px] text-zinc-500">
                    {tabCopy.tabSub}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs font-extrabold tracking-tight">
                  {tabCopy.tabTitle}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Continuous Infinite MASCOT Compliance Marquee */}
      <MascotComplianceMarquee />
    </section>
  );
}
