"use client";

import type { PpeCategory, PpeSku } from "@/data/ppe-schema";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CertificationFilterBar } from "./certification-filter-bar";
import {
  formatStandardFull,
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

export function StorefrontCatalogue({ catalogue }: StorefrontCatalogueProps) {
  const { openDrawer } = useRfq();
  const [selectedCert, setSelectedCert] = useState<CertFilterId>("ALL");
  const [selectedCategory, setSelectedCategory] = useState<PpeCategory | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showAllItems, setShowAllItems] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalogue.filter((p) => {
      if (selectedCategory !== "ALL" && p.category !== selectedCategory) return false;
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
  }, [catalogue, selectedCategory, selectedCert, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / CATALOGUE_PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const handleSelectCert = (cert: CertFilterId) => {
    setSelectedCert(cert);
    setCurrentPage(1);
  };

  const handleSelectCategory = (cat: PpeCategory | "ALL") => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    setCurrentPage(1);
  };

  const handleToggleShowAll = () => {
    setShowAllItems((prev) => !prev);
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSelectedCert("ALL");
    setSelectedCategory("ALL");
    setSearchQuery("");
    setCurrentPage(1);
  };

  return (
    <div>
      {/* Authoritative Export B2B Hero Banner */}
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-950 to-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-400">
                {UI_COPY.heroEyebrow}
              </p>
              <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                {UI_COPY.heroTitle}
              </h1>
              <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {UI_COPY.heroSubtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#catalogue"
                  className="inline-flex items-center rounded-lg bg-orange-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-orange-500 sm:text-sm"
                >
                  Browse Export PPE ({catalogue.length} SKUs)
                </a>
                <button
                  type="button"
                  onClick={openDrawer}
                  className="inline-flex items-center rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-xs font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800 sm:text-sm"
                >
                  Configure FOB / CIF / DDP RFQ
                </button>
              </div>
            </div>

            {/* Key B2B Procurement & Factory QA KPIs */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-4">
              <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  EU &amp; US Compliance
                </p>
                <p className="mt-1 font-mono text-base font-bold text-white sm:text-lg">
                  EN ISO · ANSI · NFPA
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  20345 · 388 · 11612 · 20471 · F2413
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Japan &amp; Export QA
                </p>
                <p className="mt-1 font-mono text-base font-bold text-orange-400 sm:text-lg">
                  AQL 2.5 · Needle QC
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  100% conveyor needle detection
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Production Lead Time
                </p>
                <p className="mt-1 font-mono text-base font-bold text-white sm:text-lg">
                  25 – 50 Days
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Cat Lai Port (VNCLI) · Ho Chi Minh City
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Trade Dossiers
                </p>
                <p className="mt-1 font-mono text-base font-bold text-emerald-400 sm:text-lg">
                  CO / CQ &amp; PDFs
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  EUR.1 · REX · VJEPA · Lot reports
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Storefront Container */}
      <div id="catalogue" className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <CertificationFilterBar
          catalogue={catalogue}
          selectedCert={selectedCert}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          filteredCount={filteredProducts.length}
          showAllItems={showAllItems}
          pageSize={CATALOGUE_PAGE_SIZE}
          currentPage={safePage}
          onSelectCert={handleSelectCert}
          onSelectCategory={handleSelectCategory}
          onSearchChange={handleSearchChange}
          onToggleShowAll={handleToggleShowAll}
          onReset={handleReset}
        />

        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="font-mono text-sm font-bold text-slate-800">
              No PPE SKUs match your active certification or keyword filters
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Clear the current filter combination to view all {catalogue.length} export catalogue items.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-600"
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
            onToggleShowAll={handleToggleShowAll}
            anchorId="catalogue"
          />
        )}

        {/* Regional B2B Export Manufacturing & Compliance Highlights (EU, US, Japan) */}
        <section
          id="procurement-terms"
          aria-labelledby="procurement-terms-heading"
          className="mt-10 rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
        >
          <h2
            id="procurement-terms-heading"
            className="border-b border-slate-100 pb-3 text-base font-bold tracking-tight text-slate-900 sm:text-lg"
          >
            VINATEX VN (VTGS) Export Manufacturing &amp; Compliance Architecture
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-orange-600">
                01 · EU, US &amp; Japan Market Readiness
              </p>
              <h3 className="mt-1 text-sm font-bold text-slate-900">
                Multi-Standard PPE &amp; Conveyor Needle QC
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Engineered for European CE / EN ISO importers, North American ANSI/ISEA, ASTM &amp;
                NFPA distributors, and Japanese corporate procurement requiring 100% conveyor
                needle-detection screening and ISO 2859-1 (AQL 2.5) final inspection.
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-orange-600">
                02 · Automated Ho Chi Minh City Plant
              </p>
              <h3 className="mt-1 text-sm font-bold text-slate-900">
                CNC V9E Cutting, Seam-Sealing &amp; SKU-Total MOQ
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Direct garment production on CNC V9E automated cutters (&lt; 1 mm tolerance),
                programmable bar-tackers, and hot-air seam sealers. Mix sizes and colourways freely
                within each SKU to unlock volume tier pricing.
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-orange-600">
                03 · Cat Lai Port (VNCLI) Export Desk
              </p>
              <h3 className="mt-1 text-sm font-bold text-slate-900">
                FOB, CIF &amp; DDP with CO / CQ Dossiers
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {UI_COPY.indicativeDisclaimer}
              </p>
            </div>
          </div>
        </section>

        {/* Direct Internal SEO Hub: PPE Categories & Compliance Standards */}
        <section
          aria-labelledby="export-landing-hub-heading"
          className="grid gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-2"
        >
          <div>
            <h2
              id="export-landing-hub-heading"
              className="text-sm font-bold uppercase tracking-wider text-slate-800"
            >
              Browse VINATEX VN Export Lines by Category
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Dedicated category landing pages with MOQ, lead times, and FOB/CIF/DDP Cat Lai (VNCLI) specs:
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {CATEGORY_SEO_PAGES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-orange-500 hover:bg-orange-50/50 hover:text-orange-700"
                  >
                    <span>{cat.label}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              Browse by International Compliance Standard
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Filter export lines directly by European EN ISO and North American ANSI / ASTM / NFPA standards:
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {STANDARD_SEO_PAGES.map((std) => (
                <li key={std.slug}>
                  <Link
                    href={`/standards/${std.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-slate-800 transition hover:border-orange-500 hover:bg-orange-50/50 hover:text-orange-700"
                  >
                    <span>{std.codeLabel}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
