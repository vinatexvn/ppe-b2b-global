"use client";

import { CATALOGUE, findSku, type PpeSku } from "@/data/ppe-schema";
import { useEffect } from "react";
import {
  formatStandardCode,
  formatUom,
  MAX_COMPARE_SKUS,
} from "./format";
import { useLanguage } from "./i18n/language-context";
import { ProductPhotoFrame } from "./ppe-illustration";
import { useRfq } from "./rfq-context";

/**
 * Side-by-side technical specification comparison matrix for up to 3 PPE SKUs.
 */
export function ProductComparisonModal() {
  const {
    compareSkus,
    isCompareOpen,
    closeCompare,
    toggleCompareSku,
    removeCompareSku,
    clearCompare,
    addLine,
  } = useRfq();
  const { ui, categoryMeta, localizeProduct } = useLanguage();

  useEffect(() => {
    if (!isCompareOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCompare();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCompareOpen, closeCompare]);

  if (!isCompareOpen) return null;

  const selectedProducts: PpeSku[] = compareSkus
    .map((code) => findSku(code))
    .filter((p): p is PpeSku => p !== undefined);

  const availableToAdd = CATALOGUE.filter((p) => !compareSkus.includes(p.sku));
  const fastestLeadTime =
    selectedProducts.length > 1 ? Math.min(...selectedProducts.map((p) => p.leadTimeDays)) : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ui.compare.matrixHeading}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/75 p-2.5 backdrop-blur-xs sm:p-6 lg:p-10"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCompare();
      }}
    >
      <div className="my-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-950 px-5 py-4 text-white sm:px-6">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-orange-400">
              {ui.compare.matrixEyebrow}
            </p>
            <h2 className="text-lg font-bold tracking-tight sm:text-xl">
              {ui.compare.matrixHeading} ({selectedProducts.length}/{MAX_COMPARE_SKUS})
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {selectedProducts.length < MAX_COMPARE_SKUS && availableToAdd.length > 0 && (
              <div>
                <label htmlFor="compare-add-select" className="sr-only">
                  {ui.compare.addSkuSlotPlaceholder}
                </label>
                <select
                  id="compare-add-select"
                  value=""
                  onChange={(e) => {
                    if (e.target.value) toggleCompareSku(e.target.value);
                  }}
                  className="max-w-60 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 focus:border-orange-500 focus:outline-none"
                >
                  <option value="">
                    {ui.compare.addSkuSlotPlaceholder} ({MAX_COMPARE_SKUS - selectedProducts.length})
                  </option>
                  {availableToAdd.map((item) => (
                    <option key={item.sku} value={item.sku}>
                      {item.sku} — {localizeProduct(item).name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {selectedProducts.length > 0 && (
              <button
                type="button"
                onClick={clearCompare}
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                {ui.compare.clearBtn}
              </button>
            )}

            <button
              type="button"
              onClick={closeCompare}
              aria-label="Close"
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm font-semibold text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              ✕
            </button>
          </div>
        </div>

        {selectedProducts.length === 0 ? (
          <div className="p-8 text-center">
            <p className="font-mono text-sm font-bold text-slate-800">{ui.compare.emptyTitle}</p>
            <p className="mt-1 text-xs text-slate-500">{ui.compare.emptySub}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {CATALOGUE.slice(0, MAX_COMPARE_SKUS).map((item) => (
                <button
                  key={item.sku}
                  type="button"
                  onClick={() => toggleCompareSku(item.sku)}
                  className="rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-orange-600 hover:bg-orange-50"
                >
                  + {item.sku} ({localizeProduct(item).name.replace(/^VTGS\s+/, "")})
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Horizontally scrollable comparison table for mobile & desktop */
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="w-44 min-w-[150px] p-4 align-top font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {ui.compare.specCol}
                  </th>
                  {selectedProducts.map((p) => {
                    const loc = localizeProduct(p);
                    return (
                      <th
                        key={p.sku}
                        className="min-w-[210px] border-l border-slate-200 p-4 align-top"
                      >
                        <div className="overflow-hidden rounded-lg border border-slate-200">
                          <ProductPhotoFrame images={p.images} compact />
                        </div>
                        <div className="mt-3 flex items-start justify-between gap-2">
                          <div>
                            <span className="font-mono text-xs font-bold text-slate-500">
                              {p.sku}
                            </span>
                            <h3 className="mt-0.5 text-sm font-bold leading-snug text-slate-900">
                              {loc.name}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeCompareSku(p.sku)}
                            aria-label={`Remove ${p.sku}`}
                            className="rounded border border-slate-200 px-2 py-0.5 text-xs text-slate-400 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                          >
                            ✕
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            addLine(p, { openDrawer: true });
                            closeCompare();
                          }}
                          className="mt-3 w-full rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-orange-600"
                        >
                          {ui.compare.addMoqToRfqBtn} ({p.moq.toLocaleString("en-US")}
                          {p.uom})
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {/* Category */}
                <tr>
                  <th className="bg-slate-50/90 px-4 py-3 font-semibold text-slate-600">
                    {ui.detail.ppeCategoryRow}
                  </th>
                  {selectedProducts.map((p) => {
                    const cat = categoryMeta[p.category];
                    return (
                      <td key={p.sku} className="border-l border-slate-200 px-4 py-3">
                        <span
                          className={`inline-flex rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${cat.badgeClass}`}
                        >
                          {cat.label}
                        </span>
                      </td>
                    );
                  })}
                </tr>

                {/* Certifications & Performance Ratings */}
                <tr>
                  <th className="bg-slate-50/90 px-4 py-3 font-semibold text-slate-600">
                    {ui.detail.certsHeading}
                  </th>
                  {selectedProducts.map((p) => (
                    <td key={p.sku} className="border-l border-slate-200 px-4 py-3">
                      <ul className="space-y-1.5">
                        {p.standards.map((std) => (
                          <li key={`${std.body}-${std.code}`} className="font-mono text-[11px]">
                            <span className="font-bold text-slate-900">
                              {formatStandardCode(std)}
                            </span>
                            {std.rating && (
                              <span className="ml-1.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-800">
                                {std.rating}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                {/* MOQ & Carton Multiple */}
                <tr>
                  <th className="bg-slate-50/90 px-4 py-3 font-semibold text-slate-600">
                    {ui.detail.moqRow}
                  </th>
                  {selectedProducts.map((p) => (
                    <td key={p.sku} className="border-l border-slate-200 px-4 py-3 font-mono">
                      <span className="text-sm font-bold text-slate-900">
                        MOQ: {p.moq.toLocaleString("en-US")}
                        {p.uom}
                      </span>
                      <div className="mt-0.5 font-sans text-[11px] text-slate-500">
                        {ui.detail.multiplesOf} ×{p.orderIncrement.toLocaleString("en-US")}{" "}
                        {formatUom(p.uom, p.orderIncrement)}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Quotation Terms */}
                <tr>
                  <th className="bg-slate-50/90 px-4 py-3 font-semibold text-slate-600">
                    {ui.detail.quoteBasisLabel}
                  </th>
                  {selectedProducts.map((p) => (
                    <td
                      key={p.sku}
                      className="border-l border-slate-200 px-4 py-3 font-mono text-xs text-slate-800"
                    >
                      <span className="font-bold text-slate-900">{ui.detail.quoteOnRequest}</span>
                      <div className="mt-0.5 font-sans text-[11px] text-slate-500">
                        FOB · CIF · DDP · Cat Lai (VNCLI)
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Production Lead Time */}
                <tr>
                  <th className="bg-slate-50/90 px-4 py-3 font-semibold text-slate-600">
                    {ui.detail.leadTimeRow}
                  </th>
                  {selectedProducts.map((p) => {
                    const isFastest = fastestLeadTime !== null && p.leadTimeDays === fastestLeadTime;
                    return (
                      <td key={p.sku} className="border-l border-slate-200 px-4 py-3 font-mono">
                        <span className="font-semibold text-slate-900">
                          {p.leadTimeDays} {ui.compare.daysWord}
                        </span>
                        {isFastest && (
                          <span className="ml-2 rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-bold text-sky-800">
                            {ui.compare.fastestBadge}
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>

                {/* Sizes & Colourways */}
                <tr>
                  <th className="bg-slate-50/90 px-4 py-3 font-semibold text-slate-600">
                    {ui.detail.sizeRangeRow} / {ui.detail.colorwaysRow}
                  </th>
                  {selectedProducts.map((p) => {
                    const loc = localizeProduct(p);
                    return (
                      <td key={p.sku} className="border-l border-slate-200 px-4 py-3">
                        <div className="font-mono text-[11px] text-slate-800">
                          <strong>{ui.detail.sizeLabel}:</strong> {p.sizes.join(", ")}
                        </div>
                        <div className="mt-1 text-xs text-slate-600">
                          <strong>{ui.detail.colorLabel}:</strong> {loc.colorsDisplay.join(", ")}
                        </div>
                      </td>
                    );
                  })}
                </tr>

                {/* Key Construction & Material Specs */}
                <tr>
                  <th className="bg-slate-50/90 px-4 py-3 font-semibold text-slate-600">
                    {ui.detail.engineeringOverview}
                  </th>
                  {selectedProducts.map((p) => {
                    const specs = categoryMeta[p.category].constructionSpecs;
                    const loc = localizeProduct(p);
                    return (
                      <td key={p.sku} className="border-l border-slate-200 px-4 py-3">
                        <p className="text-xs leading-relaxed text-slate-700">{loc.description}</p>
                        <dl className="mt-2.5 space-y-1.5 border-t border-slate-100 pt-2 text-[11px]">
                          {specs.map((sp) => (
                            <div key={sp.label}>
                              <dt className="font-semibold text-slate-800">{sp.label}</dt>
                              <dd className="text-slate-600">{sp.value}</dd>
                            </div>
                          ))}
                        </dl>
                      </td>
                    );
                  })}
                </tr>

                {/* PDF Datasheet Row */}
                <tr>
                  <th className="bg-slate-50/90 px-4 py-3 font-semibold text-slate-600">
                    {ui.detail.datasheetRow}
                  </th>
                  {selectedProducts.map((p) => (
                    <td key={p.sku} className="border-l border-slate-200 px-4 py-3">
                      <a
                        href={p.datasheetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-orange-600 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white"
                      >
                        <span>
                          {ui.detail.downloadPrefix} {p.sku}.pdf
                        </span>
                        <span>↗</span>
                      </a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
