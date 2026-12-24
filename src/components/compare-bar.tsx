"use client";

import { findSku } from "@/data/ppe-schema";
import { MAX_COMPARE_SKUS } from "./format";
import { useLanguage } from "./i18n/language-context";
import { useRfq } from "./rfq-context";

/**
 * Sticky bottom dock displaying up to 3 selected PPE SKUs for side-by-side comparison.
 */
export function CompareBar() {
  const {
    compareSkus,
    compareNotice,
    removeCompareSku,
    clearCompare,
    openCompare,
  } = useRfq();
  const { ui, localizeProduct } = useLanguage();

  if (compareSkus.length === 0) return null;

  return (
    <aside
      aria-label={ui.compare.trayTitle}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-800 bg-slate-950/95 text-white shadow-2xl backdrop-blur-xs"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-orange-400">
            {ui.compare.trayTitle} ({compareSkus.length}/{MAX_COMPARE_SKUS}):
          </span>

          {compareSkus.map((sku) => {
            const product = findSku(sku);
            const loc = product ? localizeProduct(product) : null;
            return (
              <span
                key={sku}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs"
              >
                <span className="font-mono font-bold text-white">{sku}</span>
                {loc && (
                  <span className="hidden max-w-36 truncate text-slate-400 md:inline">
                    {loc.name.replace(/^VTGS\s+/, "")}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => removeCompareSku(sku)}
                  aria-label={`Remove ${sku}`}
                  className="ml-0.5 rounded px-1 text-slate-400 hover:bg-slate-800 hover:text-rose-400"
                >
                  ×
                </button>
              </span>
            );
          })}

          {compareNotice && (
            <span role="status" className="text-xs font-medium text-amber-300">
              {compareNotice}
            </span>
          )}
        </div>

        <div className="flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={clearCompare}
            className="rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white"
          >
            {ui.compare.clearBtn}
          </button>
          <button
            type="button"
            onClick={openCompare}
            className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-orange-500"
          >
            <span>
              {ui.compare.compareSideBySideBtn} ({compareSkus.length})
            </span>
            <span>→</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
