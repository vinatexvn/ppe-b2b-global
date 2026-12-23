"use client";

import type { PpeCategory, PpeSku } from "@/data/ppe-schema";
import {
  CATEGORY_META,
  CERT_FILTER_OPTIONS,
  skuMatchesCertFilter,
  type CertFilterId,
} from "./format";

interface CertificationFilterBarProps {
  readonly catalogue: readonly PpeSku[];
  readonly selectedCert: CertFilterId;
  readonly selectedCategory: PpeCategory | "ALL";
  readonly searchQuery: string;
  readonly filteredCount: number;
  readonly onSelectCert: (id: CertFilterId) => void;
  readonly onSelectCategory: (cat: PpeCategory | "ALL") => void;
  readonly onSearchChange: (q: string) => void;
  readonly onReset: () => void;
}

const CATEGORIES: readonly (PpeCategory | "ALL")[] = [
  "ALL",
  "safety_footwear",
  "hand_protection",
  "protective_clothing",
  "head_protection",
];

export function CertificationFilterBar({
  catalogue,
  selectedCert,
  selectedCategory,
  searchQuery,
  filteredCount,
  onSelectCert,
  onSelectCategory,
  onSearchChange,
  onReset,
}: CertificationFilterBarProps) {
  const hasActiveFilters =
    selectedCert !== "ALL" || selectedCategory !== "ALL" || searchQuery.trim().length > 0;

  return (
    <section
      id="certifications"
      aria-label="Certification and category filters"
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5"
    >
      {/* Top row: Search + Category pills */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-xl">
          <label htmlFor="ppe-search-input" className="sr-only">
            Search PPE catalogue by SKU, product name, material or standard
          </label>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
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
            placeholder="Search SKU (e.g. WX-SB-S3-01), standard (EN 388, 20345, Cut A6), or material..."
            className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
            >
              ×
            </button>
          )}
        </div>

        {/* Category tabs */}
        <div
          role="group"
          aria-label="Filter by PPE category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            const label = cat === "ALL" ? "All Categories" : CATEGORY_META[cat].label;
            const count =
              cat === "ALL"
                ? catalogue.length
                : catalogue.filter((item) => item.category === cat).length;

            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectCategory(cat)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-slate-900 text-white shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <span>{label}</span>
                <span
                  className={`rounded px-1.5 py-0.2 font-mono text-[11px] ${
                    active ? "bg-slate-700 text-slate-100" : "bg-white text-slate-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Certification Filter Bar */}
      <div className="mt-4 border-t border-slate-100 pt-4">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Filter by Compliance Standard
          </span>
          <div className="flex items-center gap-3 text-xs text-slate-600">
            <span>
              Showing <strong className="font-mono text-slate-900">{filteredCount}</strong> of{" "}
              <span className="font-mono">{catalogue.length}</span> certified SKUs
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onReset}
                className="font-semibold text-orange-600 underline-offset-2 hover:text-orange-700 hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter by safety certification standard"
          className="flex flex-wrap gap-2"
        >
          {CERT_FILTER_OPTIONS.map((opt) => {
            const active = selectedCert === opt.id;
            const matchCount = catalogue.filter((p) => skuMatchesCertFilter(p, opt.id)).length;

            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                title={opt.description}
                onClick={() => onSelectCert(opt.id)}
                className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold transition ${
                  active
                    ? "border-orange-600 bg-orange-600 text-white shadow-xs"
                    : "border-slate-300 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50"
                }`}
              >
                <span className="font-mono">{opt.label}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                    active ? "bg-orange-700 text-orange-50" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {matchCount}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
