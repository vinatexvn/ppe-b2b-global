"use client";

import type { PpeCategory, PpeSku } from "@/data/ppe-schema";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  B2B_EXPORT_STEPS,
  FOOTWEAR_ANATOMY_LAYERS,
  FOOTWEAR_SUB_FILTERS,
  FUNCTIONAL_FABRICS_MATRIX,
  INDUSTRY_SOLUTIONS,
  VTGS_FACTORY_PILLARS,
  WORKWEAR_SUB_FILTERS,
  type FootwearSubFilterId,
  type IndustrySolution,
  type WorkwearSubFilterId,
} from "./brand-content";
import {
  CertificationFilterBar,
  type CatalogueSortId,
} from "./certification-filter-bar";
import {
  formatStandardFull,
  getStartingPriceTier,
  skuMatchesCertFilter,
  UI_COPY,
  type CertFilterId,
} from "./format";
import { PaginatedProductGrid } from "./paginated-product-grid";
import { useRfq } from "./rfq-context";
import { CATEGORY_SEO_PAGES, STANDARD_SEO_PAGES } from "./seo";

interface StorefrontCatalogueProps {
  readonly catalogue: readonly PpeSku[];
}

const CATALOGUE_PAGE_SIZE = 16;

const COMPLIANCE_TICKER_ITEMS = [
  "EN ISO 20345:2022 S3S / S1PS",
  "ASTM F2413-18 EH (6kV–10kV)",
  "EN ISO 11612 & NFPA 2112 FR",
  "ASTM F1506 CAT-2 (12 cal/cm²)",
  "EN 1149-5 CARBON-GRID ESD",
  "EN ISO 20471 HI-VIS CLASS 2/3",
  "EN 388:2016 4X43F · ANSI CUT A6",
  "EN 343 SEAM-SEALED WATERPROOF",
  "100% CONVEYOR NEEDLE-DETECTED · AQL 2.5",
] as const;

export function StorefrontCatalogue({ catalogue }: StorefrontCatalogueProps) {
  const { openDrawer, openDetail } = useRfq();
  const [selectedCert, setSelectedCert] = useState<CertFilterId>("ALL");
  const [selectedCategory, setSelectedCategory] = useState<PpeCategory | "ALL">("ALL");
  const [footwearSub, setFootwearSub] = useState<FootwearSubFilterId>("ALL");
  const [workwearSub, setWorkwearSub] = useState<WorkwearSubFilterId>("ALL");
  const [sortBy, setSortBy] = useState<CatalogueSortId>("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showAllItems, setShowAllItems] = useState(false);

  const categoryCounts = useMemo(
    () => ({
      footwear: catalogue.filter((p) => p.category === "safety_footwear").length,
      workwear: catalogue.filter((p) => p.category === "protective_clothing").length,
      gloves: catalogue.filter((p) => p.category === "hand_protection").length,
      headgear: catalogue.filter((p) => p.category === "head_protection").length,
    }),
    [catalogue],
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const activeFootwearSub = FOOTWEAR_SUB_FILTERS.find((f) => f.id === footwearSub);
    const activeWorkwearSub = WORKWEAR_SUB_FILTERS.find((f) => f.id === workwearSub);

    const base = catalogue.filter((p) => {
      if (selectedCategory !== "ALL" && p.category !== selectedCategory) return false;
      if (
        selectedCategory === "safety_footwear" &&
        footwearSub !== "ALL" &&
        activeFootwearSub &&
        !activeFootwearSub.matches(p)
      ) {
        return false;
      }
      if (
        selectedCategory === "protective_clothing" &&
        workwearSub !== "ALL" &&
        activeWorkwearSub &&
        !activeWorkwearSub.matches(p)
      ) {
        return false;
      }
      if (!skuMatchesCertFilter(p, selectedCert)) return false;
      if (q.length > 0) {
        const haystack = [
          p.sku,
          p.name,
          p.description,
          ...p.colors,
          ...p.standards.map((s) => formatStandardFull(s)),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "featured") return base;

    const sorted = [...base];
    sorted.sort((a, b) => {
      const priceA = getStartingPriceTier(a)?.unitPriceCents ?? Number.MAX_SAFE_INTEGER;
      const priceB = getStartingPriceTier(b)?.unitPriceCents ?? Number.MAX_SAFE_INTEGER;
      if (sortBy === "price_asc") return priceA - priceB;
      if (sortBy === "price_desc") return priceB - priceA;
      if (sortBy === "moq_asc") return a.moq - b.moq || priceA - priceB;
      if (sortBy === "lead_asc") return a.leadTimeDays - b.leadTimeDays || priceA - priceB;
      return 0;
    });
    return sorted;
  }, [catalogue, selectedCategory, footwearSub, workwearSub, selectedCert, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / CATALOGUE_PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const jumpToCatalogue = (
    cat: PpeCategory | "ALL",
    opts?: {
      cert?: CertFilterId;
      fwSub?: FootwearSubFilterId;
      wwSub?: WorkwearSubFilterId;
    },
  ) => {
    setSelectedCategory(cat);
    setSelectedCert(opts?.cert ?? "ALL");
    setFootwearSub(opts?.fwSub ?? "ALL");
    setWorkwearSub(opts?.wwSub ?? "ALL");
    setSearchQuery("");
    setCurrentPage(1);
    if (typeof window !== "undefined") {
      document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleApplyIndustry = (sector: IndustrySolution) => {
    jumpToCatalogue(sector.targetCategory, {
      cert: sector.targetCert ?? "ALL",
      fwSub: sector.targetFootwearSub ?? "ALL",
      wwSub: sector.targetWorkwearSub ?? "ALL",
    });
  };

  const handleSelectCategory = (cat: PpeCategory | "ALL") => {
    setSelectedCategory(cat);
    setFootwearSub("ALL");
    setWorkwearSub("ALL");
    setCurrentPage(1);
  };

  const handleSelectCert = (cert: CertFilterId) => {
    setSelectedCert(cert);
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSelectedCert("ALL");
    setSelectedCategory("ALL");
    setFootwearSub("ALL");
    setWorkwearSub("ALL");
    setSortBy("featured");
    setSearchQuery("");
    setCurrentPage(1);
  };

  return (
    <div>
      {/* ===================================================================== */}
      {/* SECTION 1: MASCOT-STYLE SPLIT CARBON INDUSTRIAL HERO                   */}
      {/* ===================================================================== */}
      <section className="bg-industrial-grid relative overflow-hidden border-b border-zinc-800 bg-[#0B0D11] text-white">
        <div className="h-1 w-full bg-gradient-to-r from-[#FF5500] via-amber-400 to-[#FF5500]" />

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Hero Left: Brand Story & Primary B2B Actions */}
            <div className="min-w-0 lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded border border-zinc-800 bg-zinc-900/90 px-3 py-1.5">
                <span className="h-2 w-2 rounded-xs bg-[#FF5500]" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-orange-400">
                  {UI_COPY.heroEyebrow}
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-black uppercase tracking-tight text-white sm:text-5xl lg:leading-[1.06]">
                Engineered to Protect.{" "}
                <span className="text-[#FF5500]">Tested to Work</span> Worldwide.
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                {UI_COPY.heroSubtitle}
              </p>

              {/* Primary Hero CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#catalogue"
                  className="inline-flex items-center gap-2 rounded bg-[#FF5500] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition hover:bg-orange-500 sm:text-sm"
                >
                  <span>Explore {catalogue.length}-SKU Catalogue</span>
                  <span aria-hidden="true">→</span>
                </a>

                <button
                  type="button"
                  onClick={() => jumpToCatalogue("safety_footwear")}
                  className="inline-flex items-center gap-2 rounded border border-zinc-600 bg-zinc-900 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#FF5500] hover:text-[#FF5500] sm:text-sm"
                >
                  <span>Safety Shoe Finder ({categoryCounts.footwear})</span>
                </button>

                <button
                  type="button"
                  onClick={openDrawer}
                  className="inline-flex items-center gap-2 rounded border border-zinc-700 bg-zinc-950/80 px-4 py-3 text-xs font-bold uppercase tracking-wider text-zinc-200 transition hover:border-zinc-400 hover:text-white sm:text-sm"
                >
                  <span>Build FOB / CIF / DDP RFQ</span>
                </button>
              </div>

              {/* 4 Industrial Factory & Export KPIs */}
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded border-l-2 border-[#FF5500] bg-zinc-900/85 px-3.5 py-2.5">
                  <p className="font-mono text-lg font-black text-white sm:text-xl">
                    {catalogue.length} SKUs
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    105 Workwear · 36 Shoes
                  </p>
                </div>
                <div className="rounded border-l-2 border-amber-400 bg-zinc-900/85 px-3.5 py-2.5">
                  <p className="font-mono text-lg font-black text-white sm:text-xl">32 Fabrics</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    TH- FR · ESD · Stretch
                  </p>
                </div>
                <div className="rounded border-l-2 border-emerald-400 bg-zinc-900/85 px-3.5 py-2.5">
                  <p className="font-mono text-lg font-black text-white sm:text-xl">AQL 2.5</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    100% Needle-Detected
                  </p>
                </div>
                <div className="rounded border-l-2 border-sky-400 bg-zinc-900/85 px-3.5 py-2.5">
                  <p className="font-mono text-lg font-black text-white sm:text-xl">VNCLI</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Cat Lai FOB · CIF · DDP
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Right: Editorial MASCOT / Strauss Bento Showcase */}
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
              {/* Primary Wide Feature Card: VTGS × WORKX Exhibition & PPE System */}
              <div className="group relative overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 sm:col-span-2">
                <div className="aspect-16/10 w-full overflow-hidden">
                  <img
                    src="/images/showcase/vtgs-workx-ppe-display-wall.webp"
                    alt="WORKX Safety by VINATEX VN (VTGS) complete head-to-toe industrial PPE exhibition display wall"
                    width={1200}
                    height={900}
                    decoding="async"
                    className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="bg-gradient-to-t from-black/95 via-black/75 to-transparent p-4 sm:absolute sm:inset-x-0 sm:bottom-0">
                  <span className="inline-block rounded-xs bg-[#FF5500] px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white">
                    VTGS × WORKX® HEAD-TO-TOE SYSTEM
                  </span>
                  <p className="mt-1 text-sm font-extrabold text-white">
                    Direct Factory Workwear, Safety Footwear, Fall-Arrest &amp; Dielectric PPE
                  </p>
                </div>
              </div>

              {/* Card 2: Strauss-Style Safety Footwear Spotlight */}
              <button
                type="button"
                onClick={() => openDetail("WX-FW-ZM732")}
                className="group relative overflow-hidden rounded-lg border border-zinc-800 bg-white text-left transition hover:border-[#FF5500]"
              >
                <div className="aspect-4/3 w-full overflow-hidden bg-[#F6F7F9]">
                  <img
                    src="/images/products/wx-fw-zm732-zm732-10kv-sand-nubuck-dielectric-safety-shoe.webp"
                    alt="WORKX ZM732 10kV dielectric sand nubuck industrial safety shoe"
                    width={1152}
                    height={864}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="bg-zinc-950 p-3 text-white">
                  <p className="font-mono text-[10px] font-bold text-[#FF5500]">
                    EN ISO 20345 · 10kV EH
                  </p>
                  <p className="mt-0.5 truncate text-xs font-extrabold">
                    ZM732 Sand Nubuck Boot →
                  </p>
                </div>
              </button>

              {/* Card 3: MASCOT-Style Offshore FR Workwear Spotlight */}
              <button
                type="button"
                onClick={() => openDetail("WX-FR-HV-01")}
                className="group relative overflow-hidden rounded-lg border border-zinc-800 bg-white text-left transition hover:border-[#FF5500]"
              >
                <div className="aspect-4/3 w-full overflow-hidden bg-[#F6F7F9]">
                  <img
                    src="/images/products/wx-fr-hv-01-offshore-hi-vis-orange-fr-jacket-front.webp"
                    alt="WORKX WX-FR-HV-01 offshore hi-vis orange flame-resistant two-piece suit"
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="bg-zinc-950 p-3 text-white">
                  <p className="font-mono text-[10px] font-bold text-amber-400">
                    NFPA 2112 · EN ISO 11612
                  </p>
                  <p className="mt-0.5 truncate text-xs font-extrabold">
                    Offshore FR Turnout Suit →
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Certified Standards Strip */}
        <div className="border-t border-zinc-800/90 bg-[#07080B] py-2.5">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-1.5 px-4 font-mono text-[11px] font-semibold text-zinc-400 sm:px-6 lg:px-8">
            {COMPLIANCE_TICKER_ITEMS.map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="text-[#FF5500]">
                  ▪
                </span>
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 2: 4-DIVISION HEAD-TO-TOE CATEGORY BENTO (STRAUSS / MASCOT)    */}
      {/* ===================================================================== */}
      <section
        aria-labelledby="divisions-heading"
        className="border-b border-zinc-200 bg-white py-10 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                01 · WORKX® Product Architecture
              </p>
              <h2
                id="divisions-heading"
                className="mt-1 text-2xl font-black uppercase tracking-tight text-zinc-950 sm:text-3xl"
              >
                Head-to-Toe Industrial Protection Divisions
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-zinc-600">
              Select a product division below to activate specialized Strauss/MASCOT technical
              filters or open its dedicated export specification hub.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Division 1: Safety Footwear (36) */}
            <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-[#F7F8FA] transition hover:border-zinc-900 hover:shadow-md">
              <div>
                <div className="relative aspect-4/3 overflow-hidden border-b border-zinc-200 bg-white">
                  <img
                    src="/images/products/wx-sb-s3-01-s3s-composite-toe-safety-boot.webp"
                    alt="WORKX Industrial and Executive Safety Footwear Series"
                    width={1152}
                    height={864}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-xs bg-zinc-950 px-2.5 py-1 font-mono text-[11px] font-extrabold text-white">
                    {categoryCounts.footwear} MODELS
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF5500]">
                    EN ISO 20345:2022 · ASTM F2413
                  </p>
                  <h3 className="mt-1 text-base font-black uppercase text-zinc-950">
                    Safety Footwear
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                    32 industrial S3S/S1PS, ESD, 6kV–10kV dielectric &amp; rigger boots + 04
                    Executive top-grain cowhide Derby &amp; Loafer models (EU 34–47).
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 border-t border-zinc-200 bg-white p-3">
                <button
                  type="button"
                  onClick={() => jumpToCatalogue("safety_footwear")}
                  className="flex-1 rounded bg-zinc-950 px-3 py-2 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#FF5500]"
                >
                  Shoe Finder
                </button>
                <Link
                  href="/categories/safety-footwear"
                  className="rounded border border-zinc-300 px-3 py-2 text-xs font-bold text-zinc-800 transition hover:border-zinc-900"
                >
                  Hub →
                </Link>
              </div>
            </div>

            {/* Division 2: Technical & FR Workwear (105) */}
            <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-[#F7F8FA] transition hover:border-zinc-900 hover:shadow-md">
              <div>
                <div className="relative aspect-4/3 overflow-hidden border-b border-zinc-200 bg-white">
                  <img
                    src="/images/products/wx-cv-fr-01-w-f08-280-gsm-inherent-flame-resistant-coverall.webp"
                    alt="WORKX Technical, Flame-Resistant, ESD and Hi-Vis Workwear Series"
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-xs bg-[#FF5500] px-2.5 py-1 font-mono text-[11px] font-extrabold text-white">
                    {categoryCounts.workwear} STYLES
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF5500]">
                    EN ISO 11612 · 20471 · 1149-5 · 343
                  </p>
                  <h3 className="mt-1 text-base font-black uppercase text-zinc-950">
                    Technical Workwear
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                    Direct VTGS factory coveralls, FDI 2-piece suits, FR 88/12 &amp; meta-aramid,
                    300D seam-sealed winter parkas, ESD cleanroom, rainwear &amp; 30 vests.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 border-t border-zinc-200 bg-white p-3">
                <button
                  type="button"
                  onClick={() => jumpToCatalogue("protective_clothing")}
                  className="flex-1 rounded bg-zinc-950 px-3 py-2 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#FF5500]"
                >
                  Filter Series
                </button>
                <Link
                  href="/categories/protective-clothing"
                  className="rounded border border-zinc-300 px-3 py-2 text-xs font-bold text-zinc-800 transition hover:border-zinc-900"
                >
                  Hub →
                </Link>
              </div>
            </div>

            {/* Division 3: Hand Protection (4) */}
            <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-[#F7F8FA] transition hover:border-zinc-900 hover:shadow-md">
              <div>
                <div className="relative aspect-4/3 overflow-hidden border-b border-zinc-200 bg-white">
                  <img
                    src="/images/products/wx-gl-cr-a6-hppe-sandy-nitrile-cut-a6-glove-front.webp"
                    alt="WORKX Cut-A6 HPPE, Latex, Chemical and Welding Gloves"
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-xs bg-zinc-950 px-2.5 py-1 font-mono text-[11px] font-extrabold text-white">
                    {categoryCounts.gloves} SERIES
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF5500]">
                    EN 388 4X43F · ANSI CUT A6 · EN 374
                  </p>
                  <h3 className="mt-1 text-base font-black uppercase text-zinc-950">
                    Hand Protection
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                    13G HPPE micro-sandy nitrile Cut A6 precision gloves, crinkle-latex mechanical
                    grip, extended chemical gauntlets &amp; cowhide welding gloves.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 border-t border-zinc-200 bg-white p-3">
                <button
                  type="button"
                  onClick={() => jumpToCatalogue("hand_protection")}
                  className="flex-1 rounded bg-zinc-950 px-3 py-2 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#FF5500]"
                >
                  Filter Gloves
                </button>
                <Link
                  href="/categories/hand-protection"
                  className="rounded border border-zinc-300 px-3 py-2 text-xs font-bold text-zinc-800 transition hover:border-zinc-900"
                >
                  Hub →
                </Link>
              </div>
            </div>

            {/* Division 4: Head Protection (4) */}
            <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-[#F7F8FA] transition hover:border-zinc-900 hover:shadow-md">
              <div>
                <div className="relative aspect-4/3 overflow-hidden border-b border-zinc-200 bg-white">
                  <img
                    src="/images/products/wx-hh-e-01-yellow-class-e-hdpe-hard-hat-fitted.webp"
                    alt="WORKX Class E Dielectric, Vented and Thermal Rescue Helmets"
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-xs bg-zinc-950 px-2.5 py-1 font-mono text-[11px] font-extrabold text-white">
                    {categoryCounts.headgear} SERIES
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF5500]">
                    EN 397 440VAC · ANSI Z89.1 CLASS E
                  </p>
                  <h3 className="mt-1 text-base font-black uppercase text-zinc-950">
                    Head Protection
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                    Non-vented Class E dielectric HDPE hard hats, crown-vented scaffolding helmets,
                    high-heat rescue helmets &amp; 360° full-brim mining headgear.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 border-t border-zinc-200 bg-white p-3">
                <button
                  type="button"
                  onClick={() => jumpToCatalogue("head_protection")}
                  className="flex-1 rounded bg-zinc-950 px-3 py-2 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#FF5500]"
                >
                  Filter Helmets
                </button>
                <Link
                  href="/categories/head-protection"
                  className="rounded border border-zinc-300 px-3 py-2 text-xs font-bold text-zinc-800 transition hover:border-zinc-900"
                >
                  Hub →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 3: MASCOT-STYLE "WORKWEAR & PPE BY INDUSTRY" SECTOR SELECTOR   */}
      {/* ===================================================================== */}
      <section
        id="industries"
        aria-labelledby="industries-heading"
        className="border-b border-zinc-200 bg-[#ECEEF2] py-10 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                02 · Tested to Work by Sector
              </p>
              <h2
                id="industries-heading"
                className="mt-1 text-2xl font-black uppercase tracking-tight text-zinc-950 sm:text-3xl"
              >
                Engineered PPE Systems for 6 High-Risk Industries
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-zinc-600">
              Matched to European HSE, US OSHA/NFPA, and Japanese FDI plant protocols—click any
              industry to filter its certified product lines below.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_SOLUTIONS.map((sector) => (
              <div
                key={sector.id}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-300/90 bg-white shadow-2xs transition hover:border-zinc-950 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-3.5 border-b border-zinc-100 bg-[#F7F8FA] p-3.5">
                    <div className="h-16 w-20 shrink-0 overflow-hidden rounded border border-zinc-200 bg-white">
                      <img
                        src={sector.image}
                        alt={sector.title}
                        width={240}
                        height={180}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#FF5500]">
                        {sector.code}
                      </span>
                      <h3 className="mt-0.5 text-sm font-black leading-snug text-zinc-950">
                        {sector.title}
                      </h3>
                      <p className="mt-0.5 truncate text-[11px] font-medium text-zinc-500">
                        {sector.environments}
                      </p>
                    </div>
                  </div>

                  <div className="p-4">
                    <p className="rounded bg-zinc-100 px-2.5 py-1 font-mono text-[10px] font-bold text-zinc-800">
                      {sector.standardsSummary}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-600">
                      {sector.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-100 px-4 py-2.5">
                  <button
                    type="button"
                    onClick={() => openDetail(sector.featuredSku)}
                    className="font-mono text-[11px] font-bold text-zinc-600 hover:text-zinc-950 hover:underline"
                  >
                    Flagship: {sector.featuredSku}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyIndustry(sector)}
                    className="inline-flex items-center gap-1 font-mono text-xs font-extrabold uppercase tracking-wider text-[#FF5500] transition hover:text-zinc-950"
                  >
                    <span>Filter Sector PPE</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 4: INTERACTIVE STRAUSS & MASCOT CATALOGUE (149 SKUs)           */}
      {/* ===================================================================== */}
      <section id="catalogue" className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
              03 · Direct B2B Export Catalogue
            </p>
            <h2 className="mt-1 text-2xl font-black uppercase tracking-tight text-zinc-950 sm:text-3xl">
              WORKX® Certified PPE &amp; Workwear ({catalogue.length} SKUs)
            </h2>
          </div>
          <p className="font-mono text-xs text-zinc-600">
            Click any card for multi-angle gallery, tier schedule &amp; PDF datasheet
          </p>
        </div>

        <CertificationFilterBar
          catalogue={catalogue}
          selectedCert={selectedCert}
          selectedCategory={selectedCategory}
          footwearSub={footwearSub}
          workwearSub={workwearSub}
          sortBy={sortBy}
          searchQuery={searchQuery}
          filteredCount={filteredProducts.length}
          showAllItems={showAllItems}
          pageSize={CATALOGUE_PAGE_SIZE}
          currentPage={safePage}
          onSelectCert={handleSelectCert}
          onSelectCategory={handleSelectCategory}
          onSelectFootwearSub={(sub) => {
            setFootwearSub(sub);
            setCurrentPage(1);
          }}
          onSelectWorkwearSub={(sub) => {
            setWorkwearSub(sub);
            setCurrentPage(1);
          }}
          onSortChange={(s) => {
            setSortBy(s);
            setCurrentPage(1);
          }}
          onSearchChange={(q) => {
            setSearchQuery(q);
            setCurrentPage(1);
          }}
          onToggleShowAll={() => {
            setShowAllItems((prev) => !prev);
            setCurrentPage(1);
          }}
          onReset={handleReset}
        />

        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-10 text-center">
            <p className="font-mono text-sm font-bold text-zinc-900">
              No WORKX® SKUs match your active protection class or keyword filters
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Reset the current filter combination to browse all {catalogue.length} certified export
              items.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 rounded bg-zinc-950 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#FF5500]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <PaginatedProductGrid
            products={filteredProducts}
            pageSize={CATALOGUE_PAGE_SIZE}
            currentPage={safePage}
            showAll={showAllItems}
            onPageChange={setCurrentPage}
            onToggleShowAll={() => {
              setShowAllItems((prev) => !prev);
              setCurrentPage(1);
            }}
            anchorId="catalogue"
          />
        )}
      </section>

      {/* ===================================================================== */}
      {/* SECTION 5: STRAUSS 4-CORE SHOE ANATOMY & TH- FUNCTIONAL TEXTILE LAB    */}
      {/* ===================================================================== */}
      <section
        id="technology"
        aria-labelledby="technology-heading"
        className="border-y border-zinc-200 bg-white py-12"
      >
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                04 · Material Science &amp; Footwear Engineering
              </p>
              <h2
                id="technology-heading"
                className="mt-1 text-2xl font-black uppercase tracking-tight text-zinc-950 sm:text-3xl"
              >
                4-Core Footwear Protection &amp; TH- Functional Textiles
              </h2>
            </div>
            <Link
              href="/categories/safety-footwear"
              className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#FF5500] hover:underline"
            >
              Open Full Safety Footwear Guide (EU 34–47) →
            </Link>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left 5 cols: Strauss-Inspired 4-Core Safety Footwear Architecture */}
            <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-[#F7F8FA] p-5 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-zinc-200 pb-3">
                  <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-zinc-950">
                    WORKX® 4-Core Safety Shoe System
                  </span>
                  <span className="rounded bg-zinc-950 px-2 py-0.5 font-mono text-[10px] font-bold text-[#FF5500]">
                    EN ISO 20345
                  </span>
                </div>

                <div className="mt-4 space-y-3.5">
                  {FOOTWEAR_ANATOMY_LAYERS.map((layer) => (
                    <div
                      key={layer.step}
                      className="rounded-lg border border-zinc-200 bg-white p-3.5 shadow-2xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="rounded-xs bg-[#FF5500] px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                          {layer.step}
                        </span>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                          {layer.code}
                        </span>
                      </div>
                      <h3 className="mt-1 text-xs font-extrabold text-zinc-950 sm:text-sm">
                        {layer.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600">{layer.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => jumpToCatalogue("safety_footwear", { fwSub: "DIELECTRIC_EH" })}
                  className="rounded bg-zinc-950 px-3 py-2 font-mono text-[11px] font-bold uppercase text-white transition hover:bg-[#FF5500]"
                >
                  6kV–10kV Dielectric Boots
                </button>
                <button
                  type="button"
                  onClick={() => jumpToCatalogue("safety_footwear", { fwSub: "EXECUTIVE" })}
                  className="rounded border border-zinc-300 bg-white px-3 py-2 font-mono text-[11px] font-bold uppercase text-zinc-800 transition hover:border-zinc-950"
                >
                  Executive Cowhide Series
                </button>
              </div>
            </div>

            {/* Right 7 cols: MASCOT-Style Proprietary TH- Functional Textile Matrix */}
            <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-2xs lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-3">
                <div>
                  <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-zinc-950">
                    Proprietary TH- Workwear Textile Specifications
                  </span>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    In-house fabric archive ensuring lot-to-lot colour continuity &amp; certified lab
                    traceability
                  </p>
                </div>
                <span className="rounded bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-800 ring-1 ring-emerald-600/20">
                  OEKO-TEX® 100 · EN · NFPA
                </span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {FUNCTIONAL_FABRICS_MATRIX.map((fab) => (
                  <div
                    key={fab.code}
                    className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-[#F9FAFB] p-3.5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-mono text-xs font-extrabold text-[#FF5500]">
                          {fab.code}
                        </span>
                        <span className="font-mono text-[10px] font-semibold text-zinc-500">
                          {fab.category}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-bold text-zinc-900">{fab.composition}</p>
                      <p className="mt-1 font-mono text-[10px] font-semibold text-zinc-600">
                        {fab.standards}
                      </p>
                    </div>
                    <p className="mt-2 border-t border-zinc-200/80 pt-2 text-[11px] leading-relaxed text-zinc-600">
                      {fab.performance}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 6: VTGS AUTOMATED FACTORY & 4-STEP B2B / OEM EXPORT PIPELINE   */}
      {/* ===================================================================== */}
      <section
        id="vtgs-factory"
        aria-labelledby="vtgs-factory-heading"
        className="bg-industrial-grid border-b border-zinc-800 bg-[#0F1218] py-12 text-white sm:py-16"
      >
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                05 · Direct Automated Manufacturing — District 12, Ho Chi Minh City
              </p>
              <h2
                id="vtgs-factory-heading"
                className="text-2xl font-black uppercase tracking-tight text-white sm:text-4xl"
              >
                Manufactured Directly at{" "}
                <span className="text-[#FF5500]">VINATEX VN (VTGS)</span>
              </h2>
              <p className="text-sm leading-relaxed text-zinc-300">
                Every WORKX® garment and private-label OEM export programme is pattern-graded,
                CNC-cut, sewn, seam-sealed, and 100% conveyor needle-detected under one roof at our
                Ho Chi Minh City facility ({UI_COPY.factoryAddress}). Direct manufacturer control
                eliminates trading-house markups and guarantees shade repeatability across multi-year
                corporate rollouts.
              </p>

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                {VTGS_FACTORY_PILLARS.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="rounded-lg border border-zinc-800 bg-zinc-900/90 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-zinc-500">
                        PILLAR {pillar.id}
                      </span>
                      <span className="rounded bg-[#FF5500]/15 px-2 py-0.5 font-mono text-[11px] font-extrabold text-[#FF5500]">
                        {pillar.metric}
                      </span>
                    </div>
                    <h3 className="mt-2 text-sm font-extrabold text-white">{pillar.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">{pillar.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Real Exhibition & Hanger Archive Showcase */}
            <div className="space-y-4 lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
                <img
                  src="/images/showcase/vtgs-workx-exhibition-booth.webp"
                  alt="VINATEX VN (VTGS) and WORKX trade exhibition booth M-01 displaying functional fabrics and cleanroom ESD garments"
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="aspect-4/3 w-full object-cover"
                />
                <div className="p-4">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF5500]">
                    INTERNATIONAL TRADE EXHIBITION · BOOTH M-01 / M-02
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                    Physical TH- functional textile library paired with live cleanroom ESD, medical
                    twill, offshore FR, and safety footwear samples ready for buyer evaluation.
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
                <img
                  src="/images/showcase/vtgs-workx-fr-offshore-showcase.webp"
                  alt="WORKX offshore hi-vis orange flame-resistant turnout suit and functional fabric swatch wall"
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="aspect-16/10 w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Step B2B & Private-Label OEM Export Pipeline */}
          <div
            id="procurement-terms"
            className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-5 sm:p-6"
          >
            <div className="flex flex-col justify-between gap-3 border-b border-zinc-800 pb-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-base font-black uppercase tracking-wide text-white sm:text-lg">
                  4-Step Global B2B &amp; Private-Label OEM Execution Pipeline
                </h3>
                <p className="mt-0.5 text-xs text-zinc-400">
                  Order standard WORKX® stock/production models or customize colourways, logos &amp;
                  sizing blocks (EU / US / Japan)
                </p>
              </div>
              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex shrink-0 items-center justify-center rounded bg-[#FF5500] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-orange-500"
              >
                Open B2B RFQ Drawer →
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {B2B_EXPORT_STEPS.map((st) => (
                <div
                  key={st.step}
                  className="rounded-lg border border-zinc-800 bg-[#0B0D11] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-extrabold text-[#FF5500]">
                      {st.step}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-zinc-400">
                      {st.timeline}
                    </span>
                  </div>
                  <h4 className="mt-2 text-sm font-bold text-white">{st.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{st.detail}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 border-t border-zinc-800/80 pt-3 text-[11px] leading-relaxed text-zinc-400">
              {UI_COPY.indicativeDisclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 7: INTERNAL SEO TAXONOMY HUB                                   */}
      {/* ===================================================================== */}
      <section
        aria-labelledby="export-landing-hub-heading"
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="grid gap-6 rounded-xl border border-zinc-200 bg-white p-5 shadow-2xs sm:p-6 lg:grid-cols-2">
          <div>
            <h2
              id="export-landing-hub-heading"
              className="font-mono text-xs font-extrabold uppercase tracking-wider text-zinc-900"
            >
              WORKX® Dedicated Category Specification Hubs
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              Direct category landing pages with protection class finders, sizing tables, and
              crawlable SKU indices:
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {CATEGORY_SEO_PAGES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="inline-flex items-center gap-1.5 rounded border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-bold text-zinc-800 transition hover:border-[#FF5500] hover:bg-orange-50/50 hover:text-[#FF5500]"
                  >
                    <span>{cat.label}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-extrabold uppercase tracking-wider text-zinc-900">
              International Compliance Standard Hubs
            </h3>
            <p className="mt-1 text-xs text-zinc-500">
              Filter WORKX® export lines directly by European EN ISO and North American ANSI / ASTM
              / NFPA standards:
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {STANDARD_SEO_PAGES.map((std) => (
                <li key={std.slug}>
                  <Link
                    href={`/standards/${std.slug}`}
                    className="inline-flex items-center gap-1.5 rounded border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-bold text-zinc-800 transition hover:border-[#FF5500] hover:bg-orange-50/50 hover:text-[#FF5500]"
                  >
                    <span>{std.codeLabel}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
