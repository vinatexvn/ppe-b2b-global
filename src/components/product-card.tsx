"use client";

import type { PpeSku } from "@/data/ppe-schema";
import Link from "next/link";
import {
  CATEGORY_META,
  formatStandardCode,
  formatUom,
  formatUsdCents,
  getBestVolumePriceTier,
  getStartingPriceTier,
  MAX_COMPARE_SKUS,
} from "./format";
import { ProductPhotoFrame } from "./ppe-illustration";
import { useRfq } from "./rfq-context";
import { CATEGORY_SLUG_BY_KEY, findStandardPageForRef } from "./seo";

interface ProductCardProps {
  readonly product: PpeSku;
}

export function ProductCard({ product }: ProductCardProps) {
  const { skuTotals, compareSkus, toggleCompareSku, addLine, openDetail } = useRfq();
  const catMeta = CATEGORY_META[product.category];
  const startingTier = getStartingPriceTier(product);
  const bestVolumeTier = getBestVolumePriceTier(product);
  const qtyInRfq = skuTotals.get(product.sku) ?? 0;

  const isComparing = compareSkus.includes(product.sku);
  const compareFull = !isComparing && compareSkus.length >= MAX_COMPARE_SKUS;

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition hover:border-slate-300 hover:shadow-md">
      {/* Clickable product photograph + Compare toggle overlay */}
      <div className="relative border-b border-slate-100">
        <button
          type="button"
          onClick={() => openDetail(product.sku)}
          className="block w-full text-left focus:outline-none"
          aria-label={`Inspect technical specifications and photo gallery for ${product.name}`}
        >
          <ProductPhotoFrame images={product.images} compact />
        </button>

        {/* Compare Toggle Pill */}
        <button
          type="button"
          aria-pressed={isComparing}
          disabled={compareFull}
          title={
            compareFull
              ? `Maximum ${MAX_COMPARE_SKUS} SKUs can be compared at once`
              : isComparing
                ? `Remove ${product.sku} from comparison`
                : `Compare ${product.sku} side-by-side`
          }
          onClick={() => toggleCompareSku(product.sku)}
          className={`absolute bottom-2.5 right-3 z-20 inline-flex items-center gap-1 rounded px-2 py-1 font-mono text-[11px] font-semibold shadow-xs transition ${
            isComparing
              ? "bg-orange-600 text-white"
              : compareFull
                ? "cursor-not-allowed bg-slate-900/70 text-slate-500"
                : "border border-slate-600 bg-slate-900/90 text-slate-200 hover:border-orange-400 hover:text-white"
          }`}
        >
          <span>
            {isComparing
              ? "✓ Comparing"
              : compareFull
                ? `+ Compare (Max ${MAX_COMPARE_SKUS})`
                : "+ Compare"}
          </span>
        </button>

        {qtyInRfq > 0 && (
          <div className="absolute bottom-2.5 left-3.5 z-20 inline-flex items-center gap-1.5 rounded bg-emerald-600 px-2 py-0.5 font-mono text-[11px] font-semibold text-white shadow-xs">
            <span>IN RFQ:</span>
            <span>
              {qtyInRfq.toLocaleString("en-US")} {formatUom(product.uom, qtyInRfq)}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        {/* Category + Lead time metadata */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href={`/categories/${CATEGORY_SLUG_BY_KEY[product.category]}`}
            className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ring-inset transition hover:opacity-85 ${catMeta.badgeClass}`}
          >
            {catMeta.label}
          </Link>
          <span className="font-mono text-xs text-slate-500">
            Lead time: <strong className="text-slate-700">{product.leadTimeDays}d</strong>
          </span>
        </div>

        {/* SKU & Exact Product Name */}
        <p className="mt-2.5 font-mono text-xs font-semibold tracking-wide text-slate-500">
          <Link
            href={`/products/${encodeURIComponent(product.sku)}`}
            className="hover:text-orange-600 hover:underline"
          >
            {product.sku}
          </Link>
        </p>
        <h2 className="mt-0.5 text-base font-bold leading-snug text-slate-900">
          <button
            type="button"
            onClick={() => openDetail(product.sku)}
            className="text-left transition hover:text-orange-600"
          >
            {product.name}
          </button>
        </h2>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
          {product.description}
        </p>

        {/* Exact Certification Badges */}
        <ul aria-label="Certifications" className="mt-3.5 flex flex-wrap gap-1.5">
          {product.standards.map((std) => {
            const stdPage = findStandardPageForRef(std);
            const badgeContent = (
              <>
                <span>{formatStandardCode(std)}</span>
                {std.rating && (
                  <span className="rounded bg-slate-200/80 px-1 text-[10px] font-semibold text-slate-900">
                    {std.rating}
                  </span>
                )}
              </>
            );
            return (
              <li key={`${std.body}-${std.code}`}>
                {stdPage ? (
                  <Link
                    href={`/standards/${stdPage.slug}`}
                    className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-800 transition hover:border-orange-400 hover:bg-orange-50/50"
                  >
                    {badgeContent}
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-800">
                    {badgeContent}
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        {/* MOQ & Starting Tier Price Grid */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-lg border border-slate-200 bg-slate-50/80 p-3">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Minimum Order (MOQ)
            </p>
            <p className="mt-0.5 font-mono text-sm font-bold text-slate-900">
              {product.moq.toLocaleString("en-US")} {formatUom(product.uom, product.moq)}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Pack multiple: ×{product.orderIncrement.toLocaleString("en-US")}
            </p>
          </div>

          <div className="border-l border-slate-200 pl-2.5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Starting Tier (List)
            </p>
            {startingTier ? (
              <>
                <p className="mt-0.5 font-mono text-sm font-bold text-slate-900">
                  {formatUsdCents(startingTier.unitPriceCents)}
                  <span className="text-xs font-normal text-slate-500"> / {product.uom}</span>
                </p>
                {bestVolumeTier && bestVolumeTier.unitPriceCents < startingTier.unitPriceCents ? (
                  <p className="mt-0.5 font-mono text-[11px] font-medium text-emerald-700">
                    {formatUsdCents(bestVolumeTier.unitPriceCents)} at{" "}
                    {bestVolumeTier.minQty.toLocaleString("en-US")}+
                  </p>
                ) : (
                  <p className="mt-0.5 text-[11px] text-slate-500">Public list tier</p>
                )}
              </>
            ) : (
              <p className="mt-0.5 text-xs font-semibold text-slate-700">Quote on request</p>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-4 flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => openDetail(product.sku)}
            className="inline-flex flex-1 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
          >
            Technical Specs
          </button>

          <Link
            href={`/products/${encodeURIComponent(product.sku)}`}
            title={`Open standalone spec page & datasheet for ${product.sku}`}
            aria-label={`Open dedicated product page for ${product.name}`}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
          >
            ↗
          </Link>

          <button
            type="button"
            onClick={() => addLine(product)}
            className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-orange-600"
          >
            <span>+ Add to RFQ</span>
          </button>
        </div>
      </div>
    </article>
  );
}
