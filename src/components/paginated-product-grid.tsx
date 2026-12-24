"use client";

import type { PpeSku } from "@/data/ppe-schema";
import { useState } from "react";
import { useLanguage } from "./i18n/language-context";
import { ProductCard } from "./product-card";

interface PaginatedProductGridProps {
  readonly products: readonly PpeSku[];
  readonly pageSize?: number;
  readonly currentPage?: number;
  readonly showAll?: boolean;
  readonly onPageChange?: (page: number) => void;
  readonly onToggleShowAll?: () => void;
  readonly anchorId?: string;
}

function buildPageNumbers(current: number, total: number): readonly (number | "ellipsis")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | "ellipsis")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push("ellipsis");
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push("ellipsis");
  pages.push(total);
  return pages;
}

export function PaginatedProductGrid({
  products,
  pageSize = 16,
  currentPage: controlledPage,
  showAll: controlledShowAll,
  onPageChange,
  onToggleShowAll,
  anchorId = "catalogue",
}: PaginatedProductGridProps) {
  const { ui } = useLanguage();
  const [internalPage, setInternalPage] = useState(1);
  const [internalShowAll, setInternalShowAll] = useState(false);

  const isShowAll = controlledShowAll ?? internalShowAll;
  const totalPages = Math.max(1, Math.ceil(products.length / pageSize));
  const rawPage = controlledPage ?? internalPage;
  const safePage = Math.min(Math.max(1, rawPage), totalPages);

  const setPage = (nextPage: number) => {
    const clamped = Math.min(Math.max(1, nextPage), totalPages);
    if (onPageChange) {
      onPageChange(clamped);
    } else {
      setInternalPage(clamped);
    }
    if (typeof window !== "undefined") {
      const el = document.getElementById(anchorId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const toggleShowAll = () => {
    if (onToggleShowAll) {
      onToggleShowAll();
    } else {
      setInternalShowAll((prev) => !prev);
      setInternalPage(1);
    }
  };

  const visibleProducts = isShowAll
    ? products
    : products.slice((safePage - 1) * pageSize, safePage * pageSize);

  const startIdx = products.length === 0 ? 0 : isShowAll ? 1 : (safePage - 1) * pageSize + 1;
  const endIdx = isShowAll ? products.length : Math.min(safePage * pageSize, products.length);
  const pageTokens = buildPageNumbers(safePage, totalPages);

  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleProducts.map((product) => (
          <ProductCard key={product.sku} product={product} />
        ))}
      </div>

      {products.length > pageSize && (
        <nav
          aria-label="Catalogue pagination"
          className="flex flex-col items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-2xs sm:flex-row"
        >
          <p className="font-mono text-xs text-slate-600">
            {ui.filter.viewing} <strong className="text-slate-900">{startIdx}–{endIdx}</strong>{" "}
            {ui.filter.of} <strong className="text-slate-900">{products.length}</strong>{" "}
            {ui.filter.skus}
            {!isShowAll && (
              <span className="text-slate-400">
                {" "}
                · {ui.filter.page} {safePage} / {totalPages}
              </span>
            )}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {!isShowAll && (
              <>
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage(safePage - 1)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {ui.filter.prev}
                </button>

                {pageTokens.map((tok, idx) =>
                  tok === "ellipsis" ? (
                    <span
                      key={`ellipsis-${idx}`}
                      aria-hidden="true"
                      className="px-1.5 font-mono text-xs text-slate-400"
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={tok}
                      type="button"
                      aria-current={tok === safePage ? "page" : undefined}
                      onClick={() => setPage(tok)}
                      className={`min-w-8 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-bold transition ${
                        tok === safePage
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 hover:bg-white"
                      }`}
                    >
                      {tok}
                    </button>
                  ),
                )}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage(safePage + 1)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {ui.filter.next}
                </button>
              </>
            )}

            <button
              type="button"
              aria-pressed={isShowAll}
              onClick={toggleShowAll}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                isShowAll
                  ? "border-slate-900 bg-slate-900 text-white hover:bg-slate-800"
                  : "border-orange-300 bg-orange-50 text-orange-800 hover:border-orange-500 hover:bg-orange-100"
              }`}
            >
              <span>
                {isShowAll ? `${ui.filter.paginatePerPage} (${pageSize})` : ui.filter.showAll}
              </span>
              <span
                className={`rounded-full px-1.5 py-0.2 font-mono text-[11px] ${
                  isShowAll ? "bg-orange-500 text-white" : "bg-orange-600 text-white"
                }`}
              >
                {products.length}
              </span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
