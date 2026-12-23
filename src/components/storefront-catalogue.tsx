"use client";

import type { PpeCategory, PpeSku } from "@/data/ppe-schema";
import { useMemo, useState } from "react";
import { CertificationFilterBar } from "./certification-filter-bar";
import {
  formatStandardFull,
  skuMatchesCertFilter,
  UI_COPY,
  type CertFilterId,
} from "./format";
import { ProductCard } from "./product-card";
import { useRfq } from "./rfq-context";

interface StorefrontCatalogueProps {
  readonly catalogue: readonly PpeSku[];
}

export function StorefrontCatalogue({ catalogue }: StorefrontCatalogueProps) {
  const { openDrawer } = useRfq();
  const [selectedCert, setSelectedCert] = useState<CertFilterId>("ALL");
  const [selectedCategory, setSelectedCategory] = useState<PpeCategory | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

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
          ...p.standards.map((s) => formatStandardFull(s)),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [catalogue, selectedCategory, selectedCert, searchQuery]);

  const handleReset = () => {
    setSelectedCert("ALL");
    setSelectedCategory("ALL");
    setSearchQuery("");
  };

  return (
    <div>
      {/* Industrial B2B Hero Banner */}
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
                  Browse Certified PPE
                </a>
                <button
                  type="button"
                  onClick={openDrawer}
                  className="inline-flex items-center rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-xs font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800 sm:text-sm"
                >
                  Open Volume RFQ Builder
                </button>
              </div>
            </div>

            {/* Key B2B Procurement KPIs */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-4">
              <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Tested Standards
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-white">EN ISO · ANSI</p>
                <p className="mt-0.5 text-[11px] text-slate-400">20345 · 388 · 11612 · Z89.1</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Tiered Pricing
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-orange-400">SKU-Total Breaks</p>
                <p className="mt-0.5 text-[11px] text-slate-400">Mix sizes &amp; colours freely</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Lead Times
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-white">30 – 50 Days</p>
                <p className="mt-0.5 text-[11px] text-slate-400">Direct Vietnam export hub</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Documentation
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-emerald-400">PDF Datasheets</p>
                <p className="mt-0.5 text-[11px] text-slate-400">Instant spec sheet per SKU</p>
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
          onSelectCert={setSelectedCert}
          onSelectCategory={setSelectedCategory}
          onSearchChange={setSearchQuery}
          onReset={handleReset}
        />

        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="font-mono text-sm font-bold text-slate-800">
              No PPE SKUs match your active certification or keyword filters
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Clear the current filter combination to view all certified catalogue items.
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
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.sku} product={product} />
            ))}
          </div>
        )}

        {/* B2B Procurement & Export Terms Footer Section */}
        <section
          id="procurement-terms"
          className="mt-10 grid gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-3 sm:p-6"
        >
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-orange-600">
              01 · Aggregated SKU MOQ
            </p>
            <h3 className="mt-1 text-sm font-bold text-slate-900">
              Mix Sizes &amp; Colours Toward One Tier
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Minimum order quantities and volume tier discounts apply to the combined SKU quantity
              across all sizes and colourways in a single RFQ, respecting carton pack multiples.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-orange-600">
              02 · Verified Test Dossiers
            </p>
            <h3 className="mt-1 text-sm font-bold text-slate-900">
              EN ISO, ANSI/ISEA, ASTM &amp; NFPA
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Download technical PDF datasheets on every product card. Pre-shipment inspection
              (SGS, Intertek, Bureau Veritas) and EUR.1 / origin certificates available per PO.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-orange-600">
              03 · Indicative List to Binding FOB/CIF/DDP
            </p>
            <h3 className="mt-1 text-sm font-bold text-slate-900">
              24-Hour Export Desk Turnaround
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {UI_COPY.indicativeDisclaimer}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
