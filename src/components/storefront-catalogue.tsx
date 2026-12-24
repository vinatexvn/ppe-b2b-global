"use client";

import { findSku, type PpeCategory, type PpeSku } from "@/data/ppe-schema";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  B2B_EXPORT_STEPS,
  FOOTWEAR_ANATOMY_LAYERS,
  FOOTWEAR_SUB_FILTERS,
  FUNCTIONAL_FABRICS_MATRIX,
  GLOVE_SUB_FILTERS,
  INDUSTRY_SOLUTIONS,
  VTGS_FACTORY_PILLARS,
  WORKWEAR_SUB_FILTERS,
  type FootwearSubFilterId,
  type GloveSubFilterId,
  type IndustrySolution,
  type WorkwearSubFilterId,
} from "./brand-content";
import {
  CertificationFilterBar,
  type CatalogueSortId,
} from "./certification-filter-bar";
import { EditorialInsightsSection } from "./editorial-insights";
import {
  formatStandardFull,
  skuMatchesCertFilter,
  UI_COPY,
  type CertFilterId,
} from "./format";
import { MascotHeroStage, ScrollReveal } from "./mascot-motion";
import { PaginatedProductGrid } from "./paginated-product-grid";
import { useRfq } from "./rfq-context";
import { CATEGORY_SEO_PAGES, STANDARD_SEO_PAGES } from "./seo";

interface StorefrontCatalogueProps {
  readonly catalogue: readonly PpeSku[];
}

const CATALOGUE_PAGE_SIZE = 16;

export function StorefrontCatalogue({ catalogue }: StorefrontCatalogueProps) {
  const { openDrawer, openDetail } = useRfq();
  const [selectedCert, setSelectedCert] = useState<CertFilterId>("ALL");
  const [selectedCategory, setSelectedCategory] = useState<PpeCategory | "ALL">("ALL");
  const [footwearSub, setFootwearSub] = useState<FootwearSubFilterId>("ALL");
  const [workwearSub, setWorkwearSub] = useState<WorkwearSubFilterId>("ALL");
  const [gloveSub, setGloveSub] = useState<GloveSubFilterId>("ALL");
  const [sortBy, setSortBy] = useState<CatalogueSortId>("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showAllItems, setShowAllItems] = useState(false);
  const [activeAnatomyIdx, setActiveAnatomyIdx] = useState(0);

  const categoryCounts = useMemo(
    () => ({
      workwear: catalogue.filter((p) => p.category === "protective_clothing").length,
      rainwear: catalogue.filter((p) => p.category === "rainwear").length,
      vests: catalogue.filter((p) => p.category === "safety_vests").length,
      gloves: catalogue.filter((p) => p.category === "hand_protection").length,
      footwear: catalogue.filter((p) => p.category === "safety_footwear").length,
      helmets: catalogue.filter((p) => p.category === "head_protection").length,
    }),
    [catalogue],
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const activeFootwearSub = FOOTWEAR_SUB_FILTERS.find((f) => f.id === footwearSub);
    const activeWorkwearSub = WORKWEAR_SUB_FILTERS.find((f) => f.id === workwearSub);
    const activeGloveSub = GLOVE_SUB_FILTERS.find((f) => f.id === gloveSub);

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
      if (
        selectedCategory === "hand_protection" &&
        gloveSub !== "ALL" &&
        activeGloveSub &&
        !activeGloveSub.matches(p)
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
      if (sortBy === "lead_asc") return a.leadTimeDays - b.leadTimeDays || a.sku.localeCompare(b.sku);
      if (sortBy === "sku_asc") return a.sku.localeCompare(b.sku);
      if (sortBy === "name_asc") return a.name.localeCompare(b.name);
      return 0;
    });
    return sorted;
  }, [
    catalogue,
    selectedCategory,
    footwearSub,
    workwearSub,
    gloveSub,
    selectedCert,
    searchQuery,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / CATALOGUE_PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const jumpToCatalogue = (
    cat: PpeCategory | "ALL",
    opts?: {
      cert?: CertFilterId;
      fwSub?: FootwearSubFilterId;
      wwSub?: WorkwearSubFilterId;
      glSub?: GloveSubFilterId;
    },
  ) => {
    setSelectedCategory(cat);
    setSelectedCert(opts?.cert ?? "ALL");
    setFootwearSub(opts?.fwSub ?? "ALL");
    setWorkwearSub(opts?.wwSub ?? "ALL");
    setGloveSub(opts?.glSub ?? "ALL");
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
      glSub: sector.targetGloveSub ?? "ALL",
    });
  };

  const handleSelectCategory = (cat: PpeCategory | "ALL") => {
    setSelectedCategory(cat);
    setFootwearSub("ALL");
    setWorkwearSub("ALL");
    setGloveSub("ALL");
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
    setGloveSub("ALL");
    setSortBy("featured");
    setSearchQuery("");
    setCurrentPage(1);
  };

  const activeAnatomyLayer =
    FOOTWEAR_ANATOMY_LAYERS[activeAnatomyIdx] ?? FOOTWEAR_ANATOMY_LAYERS[0]!;
  const activeAnatomyProduct = findSku(activeAnatomyLayer.spotlightSku);

  const divisionCards = [
    {
      category: "protective_clothing" as const,
      slug: "protective-clothing",
      countLabel: `${categoryCounts.workwear} STYLES`,
      badgeBg: "bg-[#FF5500]",
      standards: "EN ISO 13688 · EN ISO 11612 FR · EN 342",
      title: "Workwear & Uniforms",
      desc: "Direct VTGS factory coveralls, 2-piece FDI technician suits, inherent FR & CAT-2 arc-flash garments, 300D winter parkas & 600D-knee bibs.",
      cta: "Filter Workwear",
      imgSku: "WX-AP-WC30",
    },
    {
      category: "rainwear" as const,
      slug: "rainwear",
      countLabel: `${categoryCounts.rainwear} RAIN SUITS`,
      badgeBg: "bg-sky-600",
      standards: "EN 343 CLASS 3:1 · HF-WELDED & PU",
      title: "Industrial Rainwear",
      desc: "100% waterproof HF-welded PVC, silent stretch-PU seam-taped 2-piece storm suits (Hi-Vis & dark tactical), and FR chemical rain overall.",
      cta: "Filter Rainwear",
      imgSku: "WX-AP-RC401R",
    },
    {
      category: "safety_vests" as const,
      slug: "safety-vests",
      countLabel: `${categoryCounts.vests} HI-VIS VESTS`,
      badgeBg: "bg-emerald-600",
      standards: "EN ISO 20471 · ANSI/ISEA 107",
      title: "Reflective Safety Vests",
      desc: "26 dedicated high-visibility engineer, surveyor, incident-command, two-tone airport ramp, and breathable tropical mesh safety vests.",
      cta: "Filter Safety Vests",
      imgSku: "WX-AP-RF017",
    },
    {
      category: "hand_protection" as const,
      slug: "hand-protection",
      countLabel: `${categoryCounts.gloves} GLOVE MODELS`,
      badgeBg: "bg-amber-600",
      standards: "EN 388 · EN 407 · EN ISO 374",
      title: "Safety Gloves",
      desc: "13G HPPE cut-resistant, black nitrile mechanic, cleanroom white PU, split cowhide rigger, 35 cm welding gauntlets, latex & PVC chemical gloves.",
      cta: "Glove Finder",
      imgSku: "WX-GL-LG025",
    },
    {
      category: "safety_footwear" as const,
      slug: "safety-footwear",
      countLabel: `${categoryCounts.footwear} SHOE MODELS`,
      badgeBg: "bg-zinc-950",
      standards: "EN ISO 20345:2022 · ASTM F2413 EH",
      title: "Safety Footwear",
      desc: "32 industrial S3S/S1PS, ESD semiconductor & 6kV–10kV substation dielectric boots + 04 Executive top-grain cowhide Derby & Loafer models.",
      cta: "Shoe Finder",
      imgSku: "WX-SB-S3-01",
    },
    {
      category: "head_protection" as const,
      slug: "head-protection",
      countLabel: `${categoryCounts.helmets} HELMET MODELS`,
      badgeBg: "bg-indigo-700",
      standards: "EN 397 · ANSI Z89.1 · EN 812",
      title: "Safety Helmets",
      desc: "Vented & non-vented dielectric HDPE/ABS industrial hard hats, 360° full-brim sun/rain helmets, 6-point suspension & assembly bump caps.",
      cta: "Filter Helmets",
      imgSku: "WX-HH-SH109",
    },
  ] as const;

  return (
    <div>
      {/* ===================================================================== */}
      {/* SECTION 1: MASCOT WORKWEAR KINETIC HERO STAGE & INFINITE MARQUEE      */}
      {/* ===================================================================== */}
      <MascotHeroStage
        catalogueCount={catalogue.length}
        footwearCount={categoryCounts.footwear}
        onJumpCategory={(cat) => jumpToCatalogue(cat)}
        onOpenDetail={openDetail}
        onOpenRfq={openDrawer}
      />

      {/* ===================================================================== */}
      {/* SECTION 2: 4-DIVISION STUDIO PRODUCT ARCHITECTURE (MASCOT BENTO)      */}
      {/* ===================================================================== */}
      <section
        aria-labelledby="divisions-heading"
        className="border-b border-zinc-200 bg-white py-10 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                  01 · WORKX® Separated Product Categories
                </p>
                <h2
                  id="divisions-heading"
                  className="mt-1 text-2xl font-black uppercase tracking-tight text-zinc-950 sm:text-3xl"
                >
                  6 Dedicated Industrial PPE &amp; Workwear Lines
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-zinc-600">
                Browse each product category separately—Workwear, Rainwear, Safety Vests, Safety
                Gloves, Safety Footwear &amp; Helmets—all at{" "}
                <strong className="font-mono text-zinc-900">MOQ: 300pcs</strong>.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {divisionCards.map((div, idx) => {
              const skuObj = findSku(div.imgSku);
              const imgUrl =
                skuObj?.images[0].url ??
                "/images/products/wx-sb-s3-01-s3s-composite-toe-safety-boot.webp";
              return (
                <ScrollReveal key={div.slug} delayMs={idx * 75}>
                  <div className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-[#F7F8FA] transition-all duration-300 hover:-translate-y-1 hover:border-zinc-950 hover:shadow-xl">
                    <div>
                      <div className="h-0.5 w-full origin-left scale-x-0 bg-[#FF5500] transition-transform duration-300 group-hover:scale-x-100" />
                      <div className="relative aspect-square overflow-hidden border-b border-zinc-200 bg-[#F3F4F7] p-3">
                        <img
                          src={imgUrl}
                          alt={div.title}
                          width={1000}
                          height={1000}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <span
                          className={`absolute top-3 left-3 rounded-xs px-2.5 py-1 font-mono text-[11px] font-extrabold text-white shadow-2xs ${div.badgeBg}`}
                        >
                          {div.countLabel}
                        </span>
                        <span className="absolute right-3 bottom-3 rounded-xs bg-white/95 px-2 py-0.5 font-mono text-[10px] font-bold text-zinc-900 ring-1 ring-zinc-200">
                          MOQ: 300pcs
                        </span>
                      </div>
                      <div className="p-4">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF5500]">
                          {div.standards}
                        </p>
                        <h3 className="mt-1 text-base font-black uppercase text-zinc-950 group-hover:text-[#FF5500]">
                          {div.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-600">{div.desc}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border-t border-zinc-200 bg-white p-3">
                      <button
                        type="button"
                        onClick={() => jumpToCatalogue(div.category)}
                        className="flex-1 rounded bg-zinc-950 px-3 py-2 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#FF5500]"
                      >
                        {div.cta}
                      </button>
                      <Link
                        href={`/categories/${div.slug}`}
                        className="rounded border border-zinc-300 px-3 py-2 text-xs font-bold text-zinc-800 transition hover:border-zinc-900"
                      >
                        Hub →
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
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
          <ScrollReveal>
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
                industry to filter its certified studio lines below.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_SOLUTIONS.map((sector, idx) => (
              <ScrollReveal key={sector.id} delayMs={(idx % 3) * 80}>
                <div className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-zinc-300/90 bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-zinc-950 hover:shadow-lg">
                  <div>
                    <div className="h-0.5 w-full origin-left scale-x-0 bg-[#FF5500] transition-transform duration-300 group-hover:scale-x-100" />
                    <div className="flex items-center gap-3.5 border-b border-zinc-100 bg-[#F7F8FA] p-3.5">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-[#F3F4F7] p-1">
                        <img
                          src={sector.image}
                          alt={sector.title}
                          width={200}
                          height={200}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain transition duration-500 group-hover:scale-110"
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
                      className="inline-flex items-center gap-1 font-mono text-xs font-extrabold uppercase tracking-wider text-[#FF5500] transition group-hover:translate-x-0.5 hover:text-zinc-950"
                    >
                      <span>Filter Sector PPE</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 4: INTERACTIVE STUDIO CATALOGUE (111 SKUs · MOQ: 300pcs)       */}
      {/* ===================================================================== */}
      <section id="catalogue" className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                03 · Direct B2B Export Catalogue
              </p>
              <h2 className="mt-1 text-2xl font-black uppercase tracking-tight text-zinc-950 sm:text-3xl">
                WORKX® Certified PPE &amp; Workwear ({catalogue.length} Studio SKUs)
              </h2>
            </div>
            <p className="font-mono text-xs text-zinc-600">
              MOQ: 300pcs per SKU · Click any card for technical specs, PDF datasheet &amp; B2B RFQ
            </p>
          </div>
        </ScrollReveal>

        <CertificationFilterBar
          catalogue={catalogue}
          selectedCert={selectedCert}
          selectedCategory={selectedCategory}
          footwearSub={footwearSub}
          workwearSub={workwearSub}
          gloveSub={gloveSub}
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
          onSelectGloveSub={(sub) => {
            setGloveSub(sub);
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
      {/* SECTION 5: INTERACTIVE 4-CORE SHOE ANATOMY & TH- FUNCTIONAL TEXTILES  */}
      {/* ===================================================================== */}
      <section
        id="technology"
        aria-labelledby="technology-heading"
        className="border-y border-zinc-200 bg-white py-12"
      >
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                  04 · Interactive Material Science &amp; Footwear Engineering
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
          </ScrollReveal>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left 5 cols: Interactive 4-Core Safety Footwear Explorer */}
            <ScrollReveal className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-xl border border-zinc-200 bg-[#F7F8FA] p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-zinc-200 pb-3">
                    <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-zinc-950">
                      WORKX® Interactive 4-Core Shoe Explorer
                    </span>
                    <span className="rounded bg-zinc-950 px-2 py-0.5 font-mono text-[10px] font-bold text-[#FF5500]">
                      EN ISO 20345
                    </span>
                  </div>

                  {/* Live Studio Spotlight Preview synced to active core */}
                  {activeAnatomyProduct && (
                    <div className="mt-4 flex items-center gap-3.5 rounded-xl border border-zinc-200 bg-white p-3 shadow-2xs">
                      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-[#F3F4F7] p-1">
                        <img
                          key={activeAnatomyProduct.sku}
                          src={activeAnatomyProduct.images[0].url}
                          alt={activeAnatomyProduct.images[0].alt}
                          width={240}
                          height={240}
                          loading="lazy"
                          decoding="async"
                          className="animate-mascot-text h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="rounded-xs bg-[#FF5500] px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-white">
                          CORE {activeAnatomyLayer.step} SPOTLIGHT · {activeAnatomyProduct.sku}
                        </span>
                        <p className="mt-1 line-clamp-2 text-xs font-extrabold text-zinc-950">
                          {activeAnatomyProduct.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => openDetail(activeAnatomyProduct.sku)}
                          className="mt-1 font-mono text-[11px] font-bold text-[#FF5500] hover:underline"
                        >
                          Inspect Full Spec &amp; PDF →
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="mt-3.5 space-y-2.5">
                    {FOOTWEAR_ANATOMY_LAYERS.map((layer, idx) => {
                      const isSelected = idx === activeAnatomyIdx;
                      return (
                        <button
                          key={layer.step}
                          type="button"
                          onMouseEnter={() => setActiveAnatomyIdx(idx)}
                          onClick={() => setActiveAnatomyIdx(idx)}
                          className={`block w-full rounded-lg border p-3 text-left transition-all duration-200 ${
                            isSelected
                              ? "border-[#FF5500] bg-white shadow-sm ring-1 ring-[#FF5500]/25"
                              : "border-zinc-200 bg-white/80 hover:border-zinc-400"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span
                                className={`rounded-xs px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white ${
                                  isSelected ? "bg-[#FF5500]" : "bg-zinc-800"
                                }`}
                              >
                                {layer.step}
                              </span>
                              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                                {layer.code}
                              </span>
                            </div>
                            <span className="font-mono text-[10px] font-semibold text-zinc-400">
                              {layer.spotlightSku}
                            </span>
                          </div>
                          <h3 className="mt-1 text-xs font-extrabold text-zinc-950 sm:text-sm">
                            {layer.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                            {layer.detail}
                          </p>
                        </button>
                      );
                    })}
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
            </ScrollReveal>

            {/* Right 7 cols: MASCOT-Style Proprietary TH- Functional Textile Matrix */}
            <ScrollReveal delayMs={100} className="lg:col-span-7">
              <div className="h-full rounded-xl border border-zinc-200 bg-white p-5 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-3">
                  <div>
                    <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-zinc-950">
                      Proprietary TH- Workwear Textile Specifications
                    </span>
                    <p className="mt-0.5 text-xs text-zinc-500">
                      In-house fabric archive ensuring lot-to-lot colour continuity &amp; certified
                      lab traceability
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
                      className="group flex flex-col justify-between rounded-lg border border-zinc-200 bg-[#F9FAFB] p-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-zinc-900 hover:bg-white hover:shadow-sm"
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
            </ScrollReveal>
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
            <ScrollReveal className="space-y-4 lg:col-span-7">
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
                    className="group rounded-lg border border-zinc-800 bg-zinc-900/90 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#FF5500]"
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
            </ScrollReveal>

            {/* Real Trade Exhibition Editorial Photography (Triển Lãm) */}
            <ScrollReveal delayMs={120} className="space-y-4 lg:col-span-5">
              <div className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
                <div className="overflow-hidden">
                  <img
                    src="/images/editorial/asiafas-2026-booth-m01-international-buyer.webp"
                    alt="International B2B buyer visiting VINATEX VN (VTGS) and WORKX Booth M-01 at the 2026 Asia Fashion Vietnam Show"
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="aspect-16/10 w-full object-cover transition duration-500 group-hover:scale-103"
                  />
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF5500]">
                    ASIAFAS 2026 INTERNATIONAL EXHIBITION · BOOTH M-01
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                    Physical 32-code TH- functional textile library and live WORKX® export garment
                    samples inspected on-site by international B2B procurement buyers.
                  </p>
                </div>
              </div>

              <div className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
                <img
                  src="/images/editorial/vtgs-workx-team-european-buyer-consultation.webp"
                  alt="VTGS executive and merchandising team consulting with a European buyer on WORKX flame-retardant and high-visibility workwear"
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="aspect-16/10 w-full object-cover transition duration-500 group-hover:scale-103"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* 4-Step B2B & Private-Label OEM Export Pipeline */}
          <ScrollReveal>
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
                    MOQ: 300pcs per SKU · Customize corporate colourways, logos &amp; sizing blocks
                    (EU / US / Japan)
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
                    className="group rounded-lg border border-zinc-800 bg-[#0B0D11] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#FF5500]"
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
          </ScrollReveal>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 6B: EDITORIAL CONTENT POSTS & TRADE EXHIBITION STORIES         */}
      {/* ===================================================================== */}
      <EditorialInsightsSection
        onFilterDivision={(cat) => jumpToCatalogue(cat)}
        onOpenRfq={openDrawer}
      />

      {/* ===================================================================== */}
      {/* SECTION 7: INTERNAL SEO TAXONOMY HUB                                   */}
      {/* ===================================================================== */}
      <section
        aria-labelledby="export-landing-hub-heading"
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
      >
        <ScrollReveal>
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
                crawlable SKU indices (MOQ: 300pcs):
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
        </ScrollReveal>
      </section>
    </div>
  );
}
