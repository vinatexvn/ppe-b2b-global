"use client";

import Link from "next/link";
import { formatUsdCents, MAX_COMPARE_SKUS, UI_COPY } from "./format";
import { useRfq } from "./rfq-context";

export function SiteHeader() {
  const { lines, skuTotals, compareSkus, pricedOrder, openDrawer, openCompare } = useRfq();
  const skuCount = skuTotals.size;
  const hasLines = lines.length > 0;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950 text-white shadow-sm">
      {/* Top compliance & Incoterm bar */}
      <div className="border-b border-slate-800/90 bg-slate-900/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-1.5 text-[11px] font-medium text-slate-300 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-orange-400">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              DIRECT FACTORY EXPORT · EU · US · JP
            </span>
            <span className="hidden text-slate-500 md:inline">|</span>
            <span className="hidden md:inline">
              EN ISO 20345 · EN 388 · EN ISO 11612 · ANSI/ISEA · AQL 2.5
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px] text-slate-400">
            <span>FOB · CIF · DDP</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">CAT LAI (VNCLI)</span>
          </div>
        </div>
      </div>

      {/* Main header row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3.5 lg:px-8">
        <Link href="/" className="group flex min-w-0 items-center gap-2 focus:outline-none sm:gap-3">
          <span className="flex shrink-0 items-center justify-center rounded-md bg-white px-2 py-1 shadow-xs transition group-hover:bg-slate-50">
            <img
              src={UI_COPY.brandLogoUrl}
              alt={UI_COPY.brandLogoAlt}
              width={76}
              height={28}
              className="h-6 w-auto sm:h-7"
            />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="hidden truncate text-sm font-bold tracking-tight text-white min-[400px]:inline sm:text-lg">
                {UI_COPY.brandName}
              </span>
              <span className="hidden rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-300 sm:inline-block">
                B2B PPE EXPORT
              </span>
            </div>
            <p className="hidden text-[11px] tracking-wide text-slate-400 lg:block">
              {UI_COPY.brandSubline}
            </p>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
          <Link href="/#catalogue" className="transition hover:text-white">
            Catalogue
          </Link>
          <Link href="/#certifications" className="transition hover:text-white">
            Standards
          </Link>
          <Link href="/#procurement-terms" className="transition hover:text-white">
            Export QA
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={openCompare}
            aria-label="Open side-by-side SKU comparison matrix"
            className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white sm:gap-1.5 sm:px-3 sm:py-2"
          >
            <span className="hidden sm:inline">Compare</span>
            <span className="sm:hidden">Cmp</span>
            <span
              className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
                compareSkus.length > 0 ? "bg-orange-600 text-white" : "bg-slate-800 text-slate-400"
              }`}
            >
              {compareSkus.length}/{MAX_COMPARE_SKUS}
            </span>
          </button>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open Request for Quotation drawer"
            className="inline-flex items-center gap-1.5 rounded-md bg-orange-600 px-2.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-orange-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="hidden h-4 w-4 shrink-0 sm:block"
            >
              <path d="M3 3.5A1.5 1.5 0 0 1 4.5 2h6.879a1.5 1.5 0 0 1 1.06.44l4.122 4.12A1.5 1.5 0 0 1 17 7.622V16.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 16.5v-13Zm10.25 1.56V7.5h2.44l-2.44-2.44ZM6.25 10a.75.75 0 0 0 0 1.5h7.5a.75.75 0 0 0 0-1.5h-7.5Zm0 3a.75.75 0 0 0 0 1.5h4.5a.75.75 0 0 0 0-1.5h-4.5Z" />
            </svg>
            <span className="sm:hidden">RFQ</span>
            <span className="hidden sm:inline">RFQ Quote</span>
            {hasLines ? (
              <span className="inline-flex items-center gap-1 rounded bg-slate-950/80 px-1.5 py-0.5 font-mono text-xs text-orange-300 sm:gap-1.5 sm:px-2">
                <span>
                  {skuCount}
                  <span className="hidden sm:inline"> SKU</span>
                </span>
                {pricedOrder.ok ? (
                  <>
                    <span className="hidden text-slate-500 sm:inline">·</span>
                    <span className="hidden text-white sm:inline">
                      {formatUsdCents(pricedOrder.totalCents)}
                    </span>
                  </>
                ) : (
                  <span
                    title="One or more SKUs require quantity adjustment"
                    className="ml-0.5 inline-block h-2 w-2 rounded-full bg-amber-400"
                  />
                )}
              </span>
            ) : (
              <span className="rounded bg-orange-700/80 px-1.5 py-0.5 font-mono text-xs text-orange-100">
                0
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
