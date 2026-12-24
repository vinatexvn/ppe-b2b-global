"use client";

import { findSku, type PpeSku } from "@/data/ppe-schema";
import { validateLineQuantity, validateMoq } from "@/lib/rfq/pricing";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  formatStandardCode,
  formatUom,
  MAX_COMPARE_SKUS,
} from "./format";
import { useLanguage } from "./i18n/language-context";
import { ProductPhotoGallery } from "./ppe-illustration";
import { useRfq } from "./rfq-context";
import { CATEGORY_SLUG_BY_KEY, findStandardPageForRef } from "./seo";

export function ProductDetailBreadcrumbs({ product }: { readonly product: PpeSku }) {
  const { ui, categoryMeta, localizeProduct } = useLanguage();
  const catLabel = categoryMeta[product.category].label;
  const catSlug = CATEGORY_SLUG_BY_KEY[product.category];
  const loc = localizeProduct(product);

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500">
        <li className="inline-flex items-center gap-2">
          <Link href="/" className="transition hover:text-orange-600 hover:underline">
            {ui.nav.homeBreadcrumb}
          </Link>
        </li>
        <li className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="text-slate-400">
            /
          </span>
          <Link
            href={`/categories/${catSlug}`}
            className="transition hover:text-orange-600 hover:underline"
          >
            {catLabel}
          </Link>
        </li>
        <li className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="text-slate-400">
            /
          </span>
          <span aria-current="page" className="font-semibold text-slate-900">
            {loc.name} ({product.sku})
          </span>
        </li>
      </ol>
    </nav>
  );
}

interface ProductDetailContentProps {
  readonly product: PpeSku;
  readonly isModal?: boolean;
  readonly onClose?: () => void;
}

export function ProductDetailContent({
  product,
  isModal = false,
  onClose,
}: ProductDetailContentProps) {
  const { skuTotals, compareSkus, toggleCompareSku, openCompare, addLine } = useRfq();
  const { ui, categoryMeta, localizeProduct, localizeColor } = useLanguage();
  const loc = localizeProduct(product);
  const catMeta = categoryMeta[product.category];

  const isComparing = compareSkus.includes(product.sku);
  const compareFull = !isComparing && compareSkus.length >= MAX_COMPARE_SKUS;
  const existingSkuQty = skuTotals.get(product.sku) ?? 0;

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] ?? "");
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] ?? "");
  const [quantity, setQuantity] = useState<number>(
    existingSkuQty === 0 ? product.moq : product.orderIncrement,
  );

  useEffect(() => {
    setSelectedSize(product.sizes[0] ?? "");
    setSelectedColor(product.colors[0] ?? "");
    setQuantity(existingSkuQty === 0 ? product.moq : product.orderIncrement);
  }, [product, existingSkuQty]);

  const lineIssues = validateLineQuantity(product, quantity);
  const projectedTotal = existingSkuQty + (Number.isFinite(quantity) && quantity > 0 ? quantity : 0);
  const moqIssues = validateMoq(product, projectedTotal);

  const handleAddConfiguredLine = () => {
    if (lineIssues.length > 0) return;
    addLine(product, {
      quantity,
      ...(selectedSize ? { size: selectedSize } : {}),
      ...(selectedColor ? { color: selectedColor } : {}),
      openDrawer: true,
    });
    if (isModal && onClose) {
      onClose();
    }
  };

  return (
    <div className="bg-white">
      {/* Header bar */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-200 bg-[#0F1218] px-5 py-4 text-white sm:px-7">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-xs bg-[#FF5500] px-2 py-0.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-white">
              WORKX® · {loc.techBadgeLabel}
            </span>
            <Link
              href={`/categories/${CATEGORY_SLUG_BY_KEY[product.category]}`}
              className="inline-flex items-center rounded border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-xs font-semibold text-zinc-200 transition hover:border-[#FF5500] hover:text-white"
            >
              {catMeta.label}
            </Link>
            <span className="font-mono text-xs font-bold text-zinc-400">
              SKU: {product.sku} · VTGS Direct
            </span>
            {!isModal && (
              <Link
                href="/"
                className="ml-2 text-xs font-bold text-orange-400 hover:underline"
              >
                {ui.detail.backToAllPpe}
              </Link>
            )}
          </div>
          {isModal ? (
            <h2 className="mt-1.5 text-xl font-black tracking-tight text-white sm:text-2xl">
              {loc.name}
            </h2>
          ) : (
            <h1 className="mt-1.5 text-xl font-black tracking-tight text-white sm:text-2xl">
              {loc.name}
            </h1>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={isComparing}
            disabled={compareFull}
            onClick={() => toggleCompareSku(product.sku)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
              isComparing
                ? "border-orange-600 bg-orange-600 text-white"
                : compareFull
                  ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
                  : "border-slate-300 bg-white text-slate-800 hover:border-slate-900"
            }`}
          >
            <span>
              {isComparing
                ? ui.detail.inComparison
                : compareFull
                  ? `${ui.detail.compareSpecs} (${MAX_COMPARE_SKUS})`
                  : ui.detail.compareSpecs}
            </span>
          </button>

          {compareSkus.length >= 2 && (
            <button
              type="button"
              onClick={() => {
                if (isModal && onClose) onClose();
                openCompare();
              }}
              className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              {ui.detail.viewMatrix} ({compareSkus.length})
            </button>
          )}

          <a
            href={product.datasheetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-2xs transition hover:border-slate-900 hover:bg-slate-900 hover:text-white"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-orange-600">
              <path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.614L6.295 8.235a.75.75 0 1 0-1.09 1.03l4.25 4.5a.75.75 0 0 0 1.09 0l4.25-4.5a.75.75 0 0 0-1.09-1.03l-2.955 3.129V2.75Z" />
              <path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" />
            </svg>
            <span>{ui.detail.pdfDatasheet}</span>
          </a>

          {isModal && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Main 2-column grid */}
      <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12">
        {/* Left column: Multi-angle Product Photo Gallery + MOQ Specification + Configurator */}
        <div className="min-w-0 space-y-5 lg:col-span-5">
          <ProductPhotoGallery sku={product.sku} images={product.images} />

          {/* B2B Order & MOQ Specification */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-700">
                {ui.detail.orderTermsHeading}
              </h2>
              <span className="rounded bg-[#FF5500] px-2 py-0.5 font-mono text-xs font-extrabold text-white">
                MOQ: {product.moq.toLocaleString("en-US")}
                {product.uom}
              </span>
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-2.5 rounded-lg border border-slate-200 bg-white p-3 text-xs">
              <div>
                <dt className="font-mono text-[10px] uppercase text-slate-500">
                  {ui.detail.minOrderLabel}
                </dt>
                <dd className="mt-0.5 font-mono text-sm font-extrabold text-slate-950">
                  MOQ: {product.moq.toLocaleString("en-US")}
                  {product.uom}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase text-slate-500">
                  {ui.detail.quoteBasisLabel}
                </dt>
                <dd className="mt-0.5 font-mono text-xs font-bold text-slate-900">
                  {ui.detail.quoteOnRequest}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase text-slate-500">
                  {ui.detail.packIncrementLabel}
                </dt>
                <dd className="mt-0.5 font-mono text-xs font-semibold text-slate-800">
                  {ui.detail.multiplesOf} ×{product.orderIncrement.toLocaleString("en-US")}{" "}
                  {formatUom(product.uom, product.orderIncrement)}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase text-slate-500">Incoterms® 2020</dt>
                <dd className="mt-0.5 font-mono text-xs font-semibold text-slate-800">
                  FOB · CIF · DDP (VNCLI)
                </dd>
              </div>
            </dl>
            <p className="mt-2.5 text-[11px] leading-relaxed text-slate-500">
              {ui.detail.mixSizesNote}
            </p>
          </div>

          {/* Add to RFQ Configurator */}
          <div className="rounded-xl border border-slate-900/15 bg-slate-900 p-4 text-white">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-orange-400">
              {ui.detail.configureRfqHeading}
            </h2>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor={`detail-size-${product.sku}`}
                  className="block text-[11px] font-medium text-slate-300"
                >
                  {ui.detail.sizeLabel}
                </label>
                <select
                  id={`detail-size-${product.sku}`}
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-700 bg-slate-800 px-2.5 py-2 text-xs text-white focus:border-orange-500 focus:outline-none"
                >
                  {product.sizes.map((sz) => (
                    <option key={sz} value={sz}>
                      {sz}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor={`detail-color-${product.sku}`}
                  className="block text-[11px] font-medium text-slate-300"
                >
                  {ui.detail.colorLabel}
                </label>
                <select
                  id={`detail-color-${product.sku}`}
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-700 bg-slate-800 px-2.5 py-2 text-xs text-white focus:border-orange-500 focus:outline-none"
                >
                  {product.colors.map((clr) => (
                    <option key={clr} value={clr}>
                      {localizeColor(clr)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-3">
              <div className="flex items-center justify-between text-[11px] text-slate-300">
                <label htmlFor={`detail-qty-${product.sku}`}>
                  {ui.detail.lineQtyLabel} (×{product.orderIncrement})
                </label>
                {existingSkuQty > 0 && (
                  <span className="font-mono text-emerald-400">
                    {ui.detail.alreadyInRfq}: {existingSkuQty.toLocaleString("en-US")}
                  </span>
                )}
              </div>

              <div className="mt-1 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.max(product.orderIncrement, q - product.orderIncrement))
                  }
                  aria-label="Decrease quantity"
                  className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 font-mono text-sm font-bold hover:bg-slate-700"
                >
                  −
                </button>
                <input
                  id={`detail-qty-${product.sku}`}
                  type="number"
                  min={product.orderIncrement}
                  step={product.orderIncrement}
                  value={Number.isFinite(quantity) ? quantity : ""}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-center font-mono text-sm font-bold text-white focus:border-orange-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((q) => (Number.isFinite(q) ? q : 0) + product.orderIncrement)}
                  aria-label="Increase quantity"
                  className="rounded-md border border-slate-700 bg-slate-800 px-3 py-2 font-mono text-sm font-bold hover:bg-slate-700"
                >
                  +
                </button>
              </div>
            </div>

            {lineIssues.map((iss) => (
              <p key={iss.code} className="mt-2 text-xs text-rose-400">
                {iss.message}
              </p>
            ))}

            {lineIssues.length === 0 && moqIssues.length > 0 && (
              <p className="mt-2 text-[11px] text-amber-300">{ui.detail.moqNote}</p>
            )}

            <button
              type="button"
              disabled={lineIssues.length > 0}
              onClick={handleAddConfiguredLine}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span>{ui.detail.addLineBtn}</span>
              {lineIssues.length === 0 && Number.isFinite(quantity) && quantity > 0 && (
                <span className="font-mono text-xs text-orange-100">
                  ({quantity.toLocaleString("en-US")} {formatUom(product.uom, quantity)})
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Right column: Engineering Description, Certifications Table & Technical Spec Table */}
        <div className="min-w-0 space-y-6 lg:col-span-7">
          <div>
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
              {ui.detail.engineeringOverview}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{loc.description}</p>
          </div>

          {/* Certifications & Standards Compliance Table */}
          <div>
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
              {ui.detail.certsHeading}
            </h2>
            <div className="mt-2.5 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 font-mono text-[11px] uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-2.5">{ui.detail.stdBodyCol}</th>
                    <th className="px-4 py-2.5">{ui.detail.stdEditionCol}</th>
                    <th className="px-4 py-2.5">{ui.detail.stdRatingCol}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {product.standards.map((std) => {
                    const stdPage = findStandardPageForRef(std);
                    return (
                      <tr key={`${std.body}-${std.code}`}>
                        <td className="px-4 py-2.5 font-mono font-semibold text-slate-900">{std.body}</td>
                        <td className="px-4 py-2.5 font-mono text-slate-800">
                          {stdPage ? (
                            <Link
                              href={`/standards/${stdPage.slug}`}
                              className="font-semibold text-orange-600 hover:underline"
                            >
                              {formatStandardCode(std)}
                            </Link>
                          ) : (
                            formatStandardCode(std)
                          )}
                        </td>
                        <td className="px-4 py-2.5 font-mono text-slate-700">
                          {std.rating ? (
                            <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-900">
                              {std.rating}
                            </span>
                          ) : (
                            <span className="text-slate-400">{ui.detail.compliantLabel}</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Complete Technical Specification Table */}
          <div>
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
              {ui.detail.specTableHeading}
            </h2>
            <div className="mt-2.5 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm">
                <tbody className="divide-y divide-slate-200 bg-white">
                  <tr>
                    <th className="w-2/5 bg-slate-50 px-4 py-2.5 font-medium text-slate-600">
                      {ui.detail.skuRefRow}
                    </th>
                    <td className="px-4 py-2.5 font-mono font-semibold text-slate-900">{product.sku}</td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 font-medium text-slate-600">
                      {ui.detail.ppeCategoryRow}
                    </th>
                    <td className="px-4 py-2.5 text-slate-800">{catMeta.label}</td>
                  </tr>
                  {catMeta.constructionSpecs.map((spec) => (
                    <tr key={spec.label}>
                      <th className="bg-slate-50 px-4 py-2.5 font-medium text-slate-600">{spec.label}</th>
                      <td className="px-4 py-2.5 text-slate-800">{spec.value}</td>
                    </tr>
                  ))}
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 font-medium text-slate-600">
                      {ui.detail.moqRow}
                    </th>
                    <td className="px-4 py-2.5 font-mono font-semibold text-slate-900">
                      MOQ: {product.moq.toLocaleString("en-US")}
                      {product.uom}{" "}
                      <span className="font-sans text-xs font-normal text-slate-500">
                        ({ui.detail.combinedSizesColors})
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 font-medium text-slate-600">
                      {ui.detail.packIncrementRow}
                    </th>
                    <td className="px-4 py-2.5 font-mono text-slate-800">
                      {ui.detail.multiplesOf} ×{product.orderIncrement.toLocaleString("en-US")}{" "}
                      {formatUom(product.uom, product.orderIncrement)}
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 font-medium text-slate-600">
                      {ui.detail.sizeRangeRow}
                    </th>
                    <td className="px-4 py-2.5 font-mono text-slate-800">{product.sizes.join(", ")}</td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 font-medium text-slate-600">
                      {ui.detail.colorwaysRow}
                    </th>
                    <td className="px-4 py-2.5 text-slate-800">{loc.colorsDisplay.join(", ")}</td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 font-medium text-slate-600">
                      {ui.detail.leadTimeRow}
                    </th>
                    <td className="px-4 py-2.5 font-mono text-slate-800">
                      {product.leadTimeDays} {ui.detail.calendarDaysPort}
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 font-medium text-slate-600">
                      {ui.detail.datasheetRow}
                    </th>
                    <td className="px-4 py-2.5">
                      <a
                        href={product.datasheetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-orange-600 hover:text-orange-700 hover:underline"
                      >
                        <span>
                          {ui.detail.downloadPrefix} {product.datasheetUrl.replace("/datasheets/", "")}
                        </span>
                        <span>↗</span>
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductDetailModal() {
  const { detailSku, closeDetail } = useRfq();

  useEffect(() => {
    if (!detailSku) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDetail();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [detailSku, closeDetail]);

  if (!detailSku) return null;

  return <ProductDetailModalInner sku={detailSku} onClose={closeDetail} />;
}

function ProductDetailModalInner({
  sku,
  onClose,
}: {
  readonly sku: string;
  readonly onClose: () => void;
}) {
  const { localizeProduct } = useLanguage();
  const product = findSku(sku);
  if (!product) return null;
  const loc = localizeProduct(product);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={loc.name}
      className="fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-xs sm:p-6 lg:p-10"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="my-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <ProductDetailContent product={product} isModal onClose={onClose} />
      </div>
    </div>
  );
}
