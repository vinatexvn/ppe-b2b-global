"use client";

import type { PpeSku } from "@/data/ppe-schema";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  FOOTWEAR_SUB_FILTERS,
  GLOVE_SUB_FILTERS,
  WORKWEAR_SUB_FILTERS,
  type FootwearSubFilterId,
  type GloveSubFilterId,
  type WorkwearSubFilterId,
} from "./brand-content";
import { useLanguage } from "./i18n/language-context";
import { PaginatedProductGrid } from "./paginated-product-grid";

interface CollectionInteractiveCatalogProps {
  readonly products: readonly PpeSku[];
  readonly activeCategorySlug?: string | undefined;
}

export function CollectionInteractiveCatalog({
  products,
  activeCategorySlug,
}: CollectionInteractiveCatalogProps) {
  const { ui, localizeProduct } = useLanguage();
  const [footwearSub, setFootwearSub] = useState<FootwearSubFilterId>("ALL");
  const [workwearSub, setWorkwearSub] = useState<WorkwearSubFilterId>("ALL");
  const [gloveSub, setGloveSub] = useState<GloveSubFilterId>("ALL");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [showAll, setShowAll] = useState(false);

  const isFootwear = activeCategorySlug === "safety-footwear";
  const isWorkwear = activeCategorySlug === "protective-clothing";
  const isGloves = activeCategorySlug === "hand-protection";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const fwRule = FOOTWEAR_SUB_FILTERS.find((f) => f.id === footwearSub);
    const wwRule = WORKWEAR_SUB_FILTERS.find((f) => f.id === workwearSub);
    const glRule = GLOVE_SUB_FILTERS.find((f) => f.id === gloveSub);

    return products.filter((p) => {
      if (isFootwear && footwearSub !== "ALL" && fwRule && !fwRule.matches(p)) return false;
      if (isWorkwear && workwearSub !== "ALL" && wwRule && !wwRule.matches(p)) return false;
      if (isGloves && gloveSub !== "ALL" && glRule && !glRule.matches(p)) return false;
      if (q.length > 0) {
        const loc = localizeProduct(p);
        const hay = [
          p.sku,
          p.name,
          p.description,
          loc.name,
          loc.description,
          ...p.colors,
          ...loc.colorsDisplay,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    products,
    isFootwear,
    isWorkwear,
    isGloves,
    footwearSub,
    workwearSub,
    gloveSub,
    query,
    localizeProduct,
  ]);

  return (
    <section id="collection-catalogue" aria-labelledby="filtered-skus-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="filtered-skus-heading"
          className="text-lg font-black uppercase tracking-tight text-zinc-950 sm:text-xl"
        >
          {ui.filter.certifiedModelsHeading} ({filtered.length} {ui.filter.of} {products.length}{" "}
          {ui.filter.skus})
        </h2>
        <Link
          href="/#catalogue"
          className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#FF5500] hover:underline"
        >
          {ui.filter.backFullFinder}
        </Link>
      </div>

      {/* Strauss Safety Shoe Protection-Class Bar on /categories/safety-footwear */}
      {isFootwear && (
        <div className="rounded-xl border border-zinc-300 bg-white p-4 shadow-2xs">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-zinc-950">
              {ui.filter.shoeFinderTitle}
            </span>
            <span className="text-xs text-zinc-500">
              {ui.filter.footwearSubs[footwearSub]?.summary}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FOOTWEAR_SUB_FILTERS.map((sub) => {
              const active = footwearSub === sub.id;
              const count = products.filter((p) => sub.matches(p)).length;
              const subCopy = ui.filter.footwearSubs[sub.id];
              return (
                <button
                  key={sub.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setFootwearSub(sub.id);
                    setPage(1);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? "border-[#FF5500] bg-[#FF5500] text-white"
                      : "border-zinc-300 bg-zinc-50 text-zinc-800 hover:border-zinc-950 hover:bg-white"
                  }`}
                >
                  <span>{subCopy?.label ?? sub.label}</span>
                  <span
                    className={`rounded-xs px-1.5 py-0.2 font-mono text-[10px] ${
                      active ? "bg-black/25 text-white" : "bg-white text-zinc-600"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* MASCOT Workwear Collection Series Bar on /categories/protective-clothing */}
      {isWorkwear && (
        <div className="rounded-xl border border-zinc-300 bg-white p-4 shadow-2xs">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-zinc-950">
              {ui.filter.workwearFinderTitle}
            </span>
            <span className="text-xs text-zinc-500">
              {ui.filter.workwearSubs[workwearSub]?.summary}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {WORKWEAR_SUB_FILTERS.map((sub) => {
              const active = workwearSub === sub.id;
              const count = products.filter((p) => sub.matches(p)).length;
              const subCopy = ui.filter.workwearSubs[sub.id];
              return (
                <button
                  key={sub.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setWorkwearSub(sub.id);
                    setPage(1);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? "border-[#FF5500] bg-[#FF5500] text-white"
                      : "border-zinc-300 bg-zinc-50 text-zinc-800 hover:border-zinc-950 hover:bg-white"
                  }`}
                >
                  <span>{subCopy?.label ?? sub.label}</span>
                  <span
                    className={`rounded-xs px-1.5 py-0.2 font-mono text-[10px] ${
                      active ? "bg-black/25 text-white" : "bg-white text-zinc-600"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Safety Gloves Technical Finder Bar on /categories/hand-protection */}
      {isGloves && (
        <div className="rounded-xl border border-zinc-300 bg-white p-4 shadow-2xs">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-zinc-950">
              {ui.filter.gloveFinderTitle}
            </span>
            <span className="text-xs text-zinc-500">
              {ui.filter.gloveSubs[gloveSub]?.summary}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {GLOVE_SUB_FILTERS.map((sub) => {
              const active = gloveSub === sub.id;
              const count = products.filter((p) => sub.matches(p)).length;
              const subCopy = ui.filter.gloveSubs[sub.id];
              return (
                <button
                  key={sub.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setGloveSub(sub.id);
                    setPage(1);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? "border-[#FF5500] bg-[#FF5500] text-white"
                      : "border-zinc-300 bg-zinc-50 text-zinc-800 hover:border-zinc-950 hover:bg-white"
                  }`}
                >
                  <span>{subCopy?.label ?? sub.label}</span>
                  <span
                    className={`rounded-xs px-1.5 py-0.2 font-mono text-[10px] ${
                      active ? "bg-black/25 text-white" : "bg-white text-zinc-600"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick model keyword search when >8 items */}
      {products.length > 8 && (
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            aria-label={ui.filter.quickFilterPlaceholder}
            placeholder={ui.filter.quickFilterPlaceholder}
            className="w-full max-w-md rounded border border-zinc-300 bg-white px-3.5 py-2 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
          />
          {(query.length > 0 ||
            footwearSub !== "ALL" ||
            workwearSub !== "ALL" ||
            gloveSub !== "ALL") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFootwearSub("ALL");
                setWorkwearSub("ALL");
                setGloveSub("ALL");
                setPage(1);
              }}
              className="text-xs font-bold text-[#FF5500] hover:underline"
            >
              {ui.filter.clearFilter}
            </button>
          )}
        </div>
      )}

      <PaginatedProductGrid
        products={filtered}
        pageSize={16}
        currentPage={page}
        showAll={showAll}
        onPageChange={setPage}
        onToggleShowAll={() => {
          setShowAll((prev) => !prev);
          setPage(1);
        }}
        anchorId="collection-catalogue"
      />
    </section>
  );
}
