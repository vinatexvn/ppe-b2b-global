"use client";

import Link from "next/link";
import { useState } from "react";
import { MAX_COMPARE_SKUS, UI_COPY } from "./format";
import { useRfq } from "./rfq-context";

const NAV_ITEMS = [
  { label: "Workwear", badge: "46", href: "/categories/protective-clothing" },
  { label: "Rainwear", badge: "7", href: "/categories/rainwear" },
  { label: "Safety Vests", badge: "26", href: "/categories/safety-vests" },
  { label: "Safety Gloves", badge: "17", href: "/categories/hand-protection" },
  { label: "Safety Shoes", badge: "36", href: "/categories/safety-footwear" },
  { label: "Helmets", badge: "8", href: "/categories/head-protection" },
  { label: "Factory & Insights", badge: "6", href: "/insights" },
] as const;

export function SiteHeader() {
  const { lines, skuTotals, totalUnits, compareSkus, pricedOrder, openDrawer, openCompare } =
    useRfq();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const skuCount = skuTotals.size;
  const hasLines = lines.length > 0;

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-800 bg-[#0B0D11] text-white shadow-md">
      {/* Row 1: MASCOT / Strauss Industrial Dispatch & Compliance Strip */}
      <div className="border-b border-zinc-800/90 bg-[#07080B]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-1.5 text-[11px] font-medium text-zinc-400 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono font-semibold tracking-wide text-[#FF5500]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5500]" />
              <span className="truncate">VTGS DIRECT FACTORY × WORKX® PPE</span>
            </span>
            <span className="hidden text-zinc-700 lg:inline">|</span>
            <span className="hidden truncate text-zinc-300 lg:inline">
              TESTED TO WORK · 100% CONVEYOR NEEDLE-DETECTED · ISO 2859-1 AQL 2.5
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-400">
            <span className="text-zinc-200">FOB · CIF · DDP</span>
            <span className="hidden text-zinc-600 sm:inline">|</span>
            <span className="hidden sm:inline">CAT LAI PORT (VNCLI)</span>
            <span className="hidden text-zinc-600 md:inline">|</span>
            <a
              href="mailto:nguyenthanhlong@vinatexvn.com"
              className="hidden text-zinc-300 transition hover:text-[#FF5500] md:inline"
            >
              nguyenthanhlong@vinatexvn.com
            </a>
          </div>
        </div>
      </div>

      {/* Row 2: Co-Branded Identity Lockup + Action Dock (Zero collision at any width) */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-1.5 focus:outline-none sm:gap-3"
        >
          <img
            src={UI_COPY.workxLogoDarkUrl}
            alt={UI_COPY.workxLogoAlt}
            width={132}
            height={42}
            className="h-5 w-auto shrink-0 object-contain sm:h-7"
          />
          <span aria-hidden="true" className="h-5 w-px shrink-0 bg-zinc-700/90 sm:h-6" />
          <div className="flex shrink-0 items-center gap-2.5">
            <span className="flex shrink-0 items-center justify-center rounded bg-white px-1 py-0.5 shadow-2xs sm:px-1.5">
              <img
                src={UI_COPY.brandLogoUrl}
                alt={UI_COPY.brandLogoAlt}
                width={64}
                height={24}
                className="h-3.5 w-auto sm:h-5"
              />
            </span>
            <div className="hidden md:block">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-100">
                VINATEX VN CO., LTD. (VTGS)
              </p>
              <p className="text-[11px] text-zinc-400">
                Direct Garment &amp; PPE Export Factory · Ho Chi Minh City
              </p>
            </div>
          </div>
        </Link>

        {/* Action Dock: Compare + RFQ Quote + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={openCompare}
            aria-label="Open side-by-side SKU comparison matrix"
            className="inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-xs font-bold uppercase tracking-wider text-zinc-200 transition hover:border-zinc-500 hover:text-white sm:gap-1.5 sm:px-3 sm:py-2"
          >
            <span className="hidden sm:inline">Compare</span>
            <span className="sm:hidden">Cmp</span>
            <span
              className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
                compareSkus.length > 0 ? "bg-[#FF5500] text-white" : "bg-zinc-800 text-zinc-400"
              }`}
            >
              {compareSkus.length}/{MAX_COMPARE_SKUS}
            </span>
          </button>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open Request for Quotation drawer"
            className="inline-flex items-center gap-1.5 rounded bg-[#FF5500] px-2.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition hover:bg-orange-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 sm:gap-2 sm:px-4 sm:py-2"
          >
            <span className="sm:hidden">RFQ</span>
            <span className="hidden sm:inline">B2B RFQ</span>
            {hasLines ? (
              <span className="inline-flex items-center gap-1 rounded bg-zinc-950/85 px-1.5 py-0.5 font-mono text-xs text-orange-300 sm:gap-1.5 sm:px-2">
                <span>{skuCount}</span>
                {pricedOrder.ok ? (
                  <>
                    <span className="hidden text-zinc-500 sm:inline">·</span>
                    <span className="hidden text-white sm:inline">
                      {totalUnits.toLocaleString("en-US")} pcs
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
              <span className="rounded bg-black/30 px-1.5 py-0.5 font-mono text-xs text-white">
                0
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded border border-zinc-700 bg-zinc-900 p-1.5 text-zinc-200 transition hover:border-zinc-500 hover:text-white lg:hidden"
          >
            {mobileMenuOpen ? (
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M2 4.75A.75.75 0 0 1 2.75 4h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 4.75ZM2 10a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 10Zm0 5.25a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Row 3: Desktop MASCOT / Strauss Mega-Category Bar (Single clean horizontal row) */}
      <div className="hidden border-t border-zinc-800/90 bg-[#13161E] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
          <nav
            aria-label="Primary categories and engineering sections"
            className="flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group relative inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 border-transparent px-3 py-2 text-xs font-extrabold uppercase tracking-wider text-zinc-200 transition hover:border-[#FF5500] hover:bg-zinc-900/70 hover:text-white"
              >
                <span>{item.label}</span>
                {"badge" in item && item.badge && (
                  <span className="rounded bg-zinc-800 px-1.5 py-0.2 font-mono text-[10px] font-bold text-zinc-300 transition group-hover:bg-[#FF5500] group-hover:text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          <Link
            href="/#catalogue"
            className="whitespace-nowrap font-mono text-[11px] font-bold text-zinc-400 transition hover:text-[#FF5500]"
          >
            Search 140 Studio SKUs &amp; PDF Datasheets →
          </Link>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-zinc-800 bg-[#11141B] px-4 py-4 lg:hidden"
        >
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-900/80 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-100 transition hover:border-[#FF5500]"
              >
                <span>{item.label}</span>
                {"badge" in item && item.badge ? (
                  <span className="rounded bg-[#FF5500] px-2 py-0.5 font-mono text-[11px] text-white">
                    {item.badge} SKUs
                  </span>
                ) : (
                  <span aria-hidden="true" className="text-zinc-500">
                    →
                  </span>
                )}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 pt-3 font-mono text-[11px] text-zinc-400">
            <span>MST: {UI_COPY.companyTaxId} · District 12, HCMC</span>
            <span>Hotline: {UI_COPY.exportHotline}</span>
          </div>
        </nav>
      )}
    </header>
  );
}
