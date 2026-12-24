"use client";

import type { PpeCategory, PpeSku } from "@/data/ppe-schema";
import {
  FOOTWEAR_SUB_FILTERS,
  GLOVE_SUB_FILTERS,
  WORKWEAR_SUB_FILTERS,
  type FootwearSubFilterId,
  type GloveSubFilterId,
  type WorkwearSubFilterId,
} from "./brand-content";
import {
  CATEGORY_META,
  CERT_FILTER_OPTIONS,
  skuMatchesCertFilter,
  type CertFilterId,
} from "./format";

export type CatalogueSortId =
  | "featured"
  | "lead_asc"
  | "sku_asc"
  | "name_asc";

interface CertificationFilterBarProps {
  readonly catalogue: readonly PpeSku[];
  readonly selectedCert: CertFilterId;
  readonly selectedCategory: PpeCategory | "ALL";
  readonly footwearSub: FootwearSubFilterId;
  readonly workwearSub: WorkwearSubFilterId;
  readonly gloveSub: GloveSubFilterId;
  readonly sortBy: CatalogueSortId;
  readonly searchQuery: string;
  readonly filteredCount: number;
  readonly showAllItems: boolean;
  readonly pageSize: number;
  readonly currentPage: number;
  readonly onSelectCert: (id: CertFilterId) => void;
  readonly onSelectCategory: (cat: PpeCategory | "ALL") => void;
  readonly onSelectFootwearSub: (sub: FootwearSubFilterId) => void;
  readonly onSelectWorkwearSub: (sub: WorkwearSubFilterId) => void;
  readonly onSelectGloveSub: (sub: GloveSubFilterId) => void;
  readonly onSortChange: (sort: CatalogueSortId) => void;
  readonly onSearchChange: (q: string) => void;
  readonly onToggleShowAll: () => void;
  readonly onReset: () => void;
}

const CATEGORIES: readonly (PpeCategory | "ALL")[] = [
  "ALL",
  "protective_clothing",
  "rainwear",
  "safety_vests",
  "hand_protection",
  "safety_footwear",
  "head_protection",
];

export function CertificationFilterBar({
  catalogue,
  selectedCert,
  selectedCategory,
  footwearSub,
  workwearSub,
  gloveSub,
  sortBy,
  searchQuery,
  filteredCount,
  showAllItems,
  pageSize,
  currentPage,
  onSelectCert,
  onSelectCategory,
  onSelectFootwearSub,
  onSelectWorkwearSub,
  onSelectGloveSub,
  onSortChange,
  onSearchChange,
  onToggleShowAll,
  onReset,
}: CertificationFilterBarProps) {
  const hasActiveFilters =
    selectedCert !== "ALL" ||
    selectedCategory !== "ALL" ||
    footwearSub !== "ALL" ||
    workwearSub !== "ALL" ||
    gloveSub !== "ALL" ||
    searchQuery.trim().length > 0;

  const rangeStart = filteredCount === 0 ? 0 : showAllItems ? 1 : (currentPage - 1) * pageSize + 1;
  const rangeEnd = showAllItems
    ? filteredCount
    : Math.min(currentPage * pageSize, filteredCount);

  return (
    <section
      id="certifications"
      aria-label="WORKX product finder, category tabs, certification filters, and search"
      className="overflow-hidden rounded-xl border border-zinc-300/90 bg-white shadow-sm"
    >
      {/* Top Industrial Console Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-[#111318] px-4 py-2.5 text-white sm:px-5">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-xs bg-[#FF5500]" />
          <span className="font-mono text-xs font-extrabold uppercase tracking-wider">
            WORKX® Technical Product &amp; Safety Finder
          </span>
        </div>
        <span className="font-mono text-[11px] text-zinc-400">
          {catalogue.length} Certified Export SKUs · MOQ: 300pcs (Mix Sizes &amp; Colours)
        </span>
      </div>

      <div className="p-4 sm:p-5">
        {/* Primary Category Tabs with "Show all" count badge */}
        <div className="border-b border-zinc-200 pb-4">
          <div
            role="tablist"
            aria-label="Filter catalogue by PPE category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const label = cat === "ALL" ? "Show all" : CATEGORY_META[cat].label;
              const count =
                cat === "ALL"
                  ? catalogue.length
                  : catalogue.filter((item) => item.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(cat)}
                  className={`inline-flex items-center gap-2 rounded border px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider transition ${
                    active
                      ? "border-zinc-950 bg-zinc-950 text-white shadow-xs"
                      : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-zinc-400 hover:bg-zinc-100"
                  }`}
                >
                  <span>{label}</span>
                  <span
                    className={`rounded-sm px-2 py-0.5 font-mono text-[11px] font-bold ${
                      active
                        ? "bg-[#FF5500] text-white"
                        : "bg-white text-zinc-700 ring-1 ring-zinc-200"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Context-Aware Strauss Safety Shoe Finder (when Safety Footwear is selected) */}
        {selectedCategory === "safety_footwear" && (
          <div className="mt-4 rounded-lg border border-orange-200/90 bg-orange-50/45 p-3.5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-zinc-900">
                Safety Shoe Finder — Protection Class, Dielectric &amp; Build (EN ISO 20345)
              </span>
              <span className="text-[11px] text-zinc-600">
                {FOOTWEAR_SUB_FILTERS.find((f) => f.id === footwearSub)?.summary}
              </span>
            </div>
            <div
              role="group"
              aria-label="Safety footwear technical sub-filters"
              className="flex flex-wrap gap-1.5"
            >
              {FOOTWEAR_SUB_FILTERS.map((sub) => {
                const active = footwearSub === sub.id;
                const count = catalogue.filter((p) => sub.matches(p)).length;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectFootwearSub(sub.id)}
                    className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-bold transition ${
                      active
                        ? "border-[#FF5500] bg-[#FF5500] text-white shadow-2xs"
                        : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-900"
                    }`}
                  >
                    <span>{sub.label}</span>
                    <span
                      className={`rounded-xs px-1.5 py-0.2 font-mono text-[10px] ${
                        active ? "bg-black/25 text-white" : "bg-zinc-100 text-zinc-600"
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

        {/* Context-Aware MASCOT Workwear Series Finder (when Protective Clothing is selected) */}
        {selectedCategory === "protective_clothing" && (
          <div className="mt-4 rounded-lg border border-zinc-200 bg-zinc-50 p-3.5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-zinc-900">
                WORKX® Workwear Collection Series — Direct VTGS Factory Lines
              </span>
              <span className="text-[11px] text-zinc-600">
                {WORKWEAR_SUB_FILTERS.find((f) => f.id === workwearSub)?.summary}
              </span>
            </div>
            <div
              role="group"
              aria-label="Protective workwear series sub-filters"
              className="flex flex-wrap gap-1.5"
            >
              {WORKWEAR_SUB_FILTERS.map((sub) => {
                const active = workwearSub === sub.id;
                const count = catalogue.filter((p) => sub.matches(p)).length;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectWorkwearSub(sub.id)}
                    className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-bold transition ${
                      active
                        ? "border-[#FF5500] bg-[#FF5500] text-white shadow-2xs"
                        : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-900"
                    }`}
                  >
                    <span>{sub.label}</span>
                    <span
                      className={`rounded-xs px-1.5 py-0.2 font-mono text-[10px] ${
                        active ? "bg-black/25 text-white" : "bg-zinc-100 text-zinc-600"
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

        {/* Context-Aware Safety Gloves Finder (when Hand Protection is selected) */}
        {selectedCategory === "hand_protection" && (
          <div className="mt-4 rounded-lg border border-sky-200/90 bg-sky-50/45 p-3.5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-zinc-900">
                Safety Glove Finder — Cut HPPE, Nitrile/PU, Leather Welding &amp; Chemical (EN 388)
              </span>
              <span className="text-[11px] text-zinc-600">
                {GLOVE_SUB_FILTERS.find((f) => f.id === gloveSub)?.summary}
              </span>
            </div>
            <div
              role="group"
              aria-label="Safety gloves technical sub-filters"
              className="flex flex-wrap gap-1.5"
            >
              {GLOVE_SUB_FILTERS.map((sub) => {
                const active = gloveSub === sub.id;
                const count = catalogue.filter((p) => sub.matches(p)).length;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectGloveSub(sub.id)}
                    className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-bold transition ${
                      active
                        ? "border-[#FF5500] bg-[#FF5500] text-white shadow-2xs"
                        : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-900"
                    }`}
                  >
                    <span>{sub.label}</span>
                    <span
                      className={`rounded-xs px-1.5 py-0.2 font-mono text-[10px] ${
                        active ? "bg-black/25 text-white" : "bg-zinc-100 text-zinc-600"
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

        {/* Search + Sort + Range & Show-All View Toggle */}
        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 flex-1 flex-col gap-2.5 sm:flex-row lg:max-w-2xl">
            <div className="relative min-w-0 flex-1">
              <label htmlFor="ppe-search-input" className="sr-only">
                Search WORKX catalogue by SKU, model code, product name, fabric or safety standard
              </label>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
              >
                <path
                  fillRule="evenodd"
                  d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
                  clipRule="evenodd"
                />
              </svg>
              <input
                id="ppe-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search SKU (ZM732, W-C66, TH-Y-FR1), standard (EN 20345, 10kV, ESD)..."
                className="w-full rounded border border-zinc-300 bg-zinc-50 py-2.5 pr-9 pl-10 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white focus:outline-none"
              />
              {searchQuery.length > 0 && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-zinc-800"
                >
                  ×
                </button>
              )}
            </div>

            <div className="shrink-0">
              <label htmlFor="catalogue-sort-select" className="sr-only">
                Sort PPE products
              </label>
              <select
                id="catalogue-sort-select"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as CatalogueSortId)}
                className="w-full rounded border border-zinc-300 bg-zinc-50 px-3 py-2.5 text-xs font-bold text-zinc-800 focus:border-zinc-950 focus:bg-white focus:outline-none sm:w-auto"
              >
                <option value="featured">Sort: Featured B2B</option>
                <option value="lead_asc">Fastest Lead Time</option>
                <option value="sku_asc">SKU Code (A → Z)</option>
                <option value="name_asc">Product Name (A → Z)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 text-xs text-zinc-600 lg:justify-end">
            <span>
              Viewing{" "}
              <strong className="font-mono text-zinc-950">
                {rangeStart}–{rangeEnd}
              </strong>{" "}
              of <strong className="font-mono text-zinc-950">{filteredCount}</strong> SKUs
            </span>

            {filteredCount > pageSize && (
              <button
                type="button"
                aria-pressed={showAllItems}
                onClick={onToggleShowAll}
                className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-bold transition ${
                  showAllItems
                    ? "border-[#FF5500] bg-orange-50 text-orange-900 hover:bg-orange-100"
                    : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-900"
                }`}
              >
                <span>{showAllItems ? `Paginate (${pageSize}/page)` : "Show all"}</span>
                <span
                  className={`rounded-sm px-1.5 py-0.2 font-mono text-[11px] ${
                    showAllItems ? "bg-[#FF5500] text-white" : "bg-zinc-100 text-zinc-800"
                  }`}
                >
                  {filteredCount}
                </span>
              </button>
            )}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onReset}
                className="font-bold text-[#FF5500] underline-offset-2 hover:text-orange-700 hover:underline"
              >
                Reset all
              </button>
            )}
          </div>
        </div>

        {/* Compliance Standard Filter Bar */}
        <div className="mt-4 border-t border-zinc-100 pt-3.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              Filter by International Compliance Standard
            </span>
          </div>

          <div
            role="group"
            aria-label="Filter by safety certification standard"
            className="flex flex-wrap gap-1.5"
          >
            {CERT_FILTER_OPTIONS.map((opt) => {
              const active = selectedCert === opt.id;
              const matchCount = catalogue.filter(
                (p) =>
                  (selectedCategory === "ALL" || p.category === selectedCategory) &&
                  skuMatchesCertFilter(p, opt.id),
              ).length;

              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  title={opt.description}
                  onClick={() => onSelectCert(opt.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xs border px-2.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? "border-[#FF5500] bg-[#FF5500] text-white shadow-2xs"
                      : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-900 hover:bg-zinc-50"
                  }`}
                >
                  <span className="font-mono">{opt.label}</span>
                  <span
                    className={`rounded-xs px-1.5 py-0.2 font-mono text-[10px] ${
                      active ? "bg-black/25 text-white" : "bg-zinc-100 text-zinc-600"
                    }`}
                  >
                    {matchCount}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
