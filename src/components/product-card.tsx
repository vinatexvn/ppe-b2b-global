"use client";

import type { PpeSku } from "@/data/ppe-schema";
import Link from "next/link";
import { getSkuTechnicalBadge } from "./brand-content";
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

function resolveSwatchHex(colorLabel: string): string {
  const c = colorLabel.toLowerCase();
  if (c.includes("yellow") || c.includes("lime") || c.includes("sulphur")) return "#EAB308";
  if (c.includes("orange") || c.includes("terracotta") || c.includes("rust") || c.includes("brick")) return "#F94D00";
  if (c.includes("red") || c.includes("crimson")) return "#DC2626";
  if (c.includes("navy") || c.includes("indigo")) return "#1E293B";
  if (c.includes("royal") || c.includes("cobalt") || c.includes("sky") || c.includes("blue")) return "#2563EB";
  if (c.includes("olive") || c.includes("green") || c.includes("teal") || c.includes("mint")) return "#3F6212";
  if (c.includes("sand") || c.includes("wheat") || c.includes("khaki") || c.includes("amber") || c.includes("taupe")) return "#C29B61";
  if (c.includes("white")) return "#F8FAFC";
  if (c.includes("grey") || c.includes("silver") || c.includes("charcoal") || c.includes("slate")) return "#64748B";
  if (c.includes("brown") || c.includes("espresso")) return "#5C4033";
  return "#18181B";
}

const BADGE_TONE_CLASSES = {
  orange: "bg-[#FF5500] text-white",
  dark: "bg-zinc-900 text-white",
  amber: "bg-amber-400 text-zinc-950",
  emerald: "bg-emerald-600 text-white",
  sky: "bg-sky-600 text-white",
} as const;

export function ProductCard({ product }: ProductCardProps) {
  const { skuTotals, compareSkus, toggleCompareSku, addLine, openDetail } = useRfq();
  const catMeta = CATEGORY_META[product.category];
  const startingTier = getStartingPriceTier(product);
  const bestVolumeTier = getBestVolumePriceTier(product);
  const qtyInRfq = skuTotals.get(product.sku) ?? 0;
  const techBadge = getSkuTechnicalBadge(product);

  const isComparing = compareSkus.includes(product.sku);
  const compareFull = !isComparing && compareSkus.length >= MAX_COMPARE_SKUS;

  const firstSize = product.sizes[0] ?? "";
  const lastSize = product.sizes[product.sizes.length - 1] ?? "";
  const sizeSpan =
    product.sizes.length > 1
      ? product.category === "safety_footwear"
        ? `EU ${firstSize}–${lastSize}`
        : `${firstSize}–${lastSize}`
      : firstSize;

  const primaryColor = product.colors[0] ?? "Standard";
  const swatchHex = resolveSwatchHex(primaryColor);

  return (
    <article className="group/card flex flex-col overflow-hidden rounded-lg border border-zinc-200/90 bg-white shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-zinc-400 hover:shadow-lg">
      {/* Studio Image Stage — Engelbert Strauss Style */}
      <div className="relative border-b border-zinc-100 bg-[#F6F7F9]">
        {/* Top-left Protection Class / Engineering Tag */}
        <span
          className={`pointer-events-none absolute top-2.5 left-2.5 z-20 rounded-xs px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider shadow-2xs ${
            BADGE_TONE_CLASSES[techBadge.tone]
          }`}
        >
          {techBadge.label}
        </span>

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
          className={`absolute right-2.5 bottom-2.5 z-20 inline-flex items-center gap-1 rounded-xs px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider shadow-2xs transition ${
            isComparing
              ? "bg-[#FF5500] text-white"
              : compareFull
                ? "cursor-not-allowed bg-zinc-900/65 text-zinc-400"
                : "border border-zinc-300 bg-white/95 text-zinc-800 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white"
          }`}
        >
          <span>{isComparing ? "✓ Comparing" : "+ Compare"}</span>
        </button>

        {qtyInRfq > 0 && (
          <div className="absolute bottom-2.5 left-2.5 z-20 inline-flex items-center gap-1 rounded-xs bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white shadow-2xs">
            <span>RFQ:</span>
            <span>
              {qtyInRfq.toLocaleString("en-US")} {formatUom(product.uom, qtyInRfq)}
            </span>
          </div>
        )}
      </div>

      {/* Color Swatch & Size Span Strip */}
      <div className="flex items-center justify-between gap-2 border-b border-zinc-100 bg-zinc-50/90 px-4 py-1.5 text-[11px]">
        <span className="inline-flex min-w-0 items-center gap-1.5 truncate font-medium text-zinc-700">
          <span
            aria-hidden="true"
            style={{ backgroundColor: swatchHex }}
            className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-zinc-400/60"
          />
          <span className="truncate">{primaryColor}</span>
          {product.colors.length > 1 && (
            <span className="font-mono text-[10px] text-zinc-400">
              +{product.colors.length - 1}
            </span>
          )}
        </span>
        <span className="shrink-0 font-mono text-[10px] font-semibold text-zinc-500">
          {sizeSpan}
        </span>
      </div>

      {/* Product Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-bold tracking-wide text-zinc-500">
            <span className="text-[#FF5500]">WORKX®</span> ·{" "}
            <Link
              href={`/products/${encodeURIComponent(product.sku)}`}
              className="text-zinc-700 hover:text-[#FF5500] hover:underline"
            >
              {product.sku}
            </Link>
          </span>
          <Link
            href={`/categories/${CATEGORY_SLUG_BY_KEY[product.category]}`}
            className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400 hover:text-zinc-900"
          >
            {catMeta.shortLabel}
          </Link>
        </div>

        <h2 className="mt-1 line-clamp-2 text-sm font-extrabold leading-snug text-zinc-900 sm:text-[15px]">
          <button
            type="button"
            onClick={() => openDetail(product.sku)}
            className="text-left transition group-hover/card:text-[#FF5500]"
          >
            {product.name}
          </button>
        </h2>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-600">
          {product.description}
        </p>

        {/* Compact Certified Standard Pills */}
        <ul aria-label="Certifications" className="mt-3 flex flex-wrap gap-1">
          {product.standards.slice(0, 3).map((std) => {
            const stdPage = findStandardPageForRef(std);
            const content = (
              <>
                <span>{formatStandardCode(std)}</span>
                {std.rating && (
                  <span className="rounded-xs bg-zinc-200/80 px-1 text-[9px] font-bold text-zinc-900">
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
                    className="inline-flex items-center gap-1 rounded-xs border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-800 transition hover:border-[#FF5500] hover:bg-orange-50/50"
                  >
                    {content}
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-xs border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-800">
                    {content}
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        {/* Strauss-Style High-Clarity MOQ & B2B Tier Block */}
        <div className="mt-auto pt-3.5">
          <div className="grid grid-cols-2 gap-2 rounded border border-zinc-200 bg-[#F8F9FA] px-3 py-2.5">
            <div>
              <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                MOQ · Lead {product.leadTimeDays}d
              </p>
              <p className="mt-0.5 font-mono text-xs font-extrabold text-zinc-900 sm:text-sm">
                {product.moq.toLocaleString("en-US")} {formatUom(product.uom, product.moq)}
              </p>
              <p className="font-mono text-[10px] text-zinc-500">
                Pack ×{product.orderIncrement}
              </p>
            </div>

            <div className="border-l border-zinc-200 pl-2.5">
              <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                EXW List (USD)
              </p>
              {startingTier ? (
                <>
                  <p className="mt-0.5 font-mono text-xs font-extrabold text-zinc-950 sm:text-sm">
                    {formatUsdCents(startingTier.unitPriceCents)}
                    <span className="text-[10px] font-normal text-zinc-500">/{product.uom}</span>
                  </p>
                  {bestVolumeTier && bestVolumeTier.unitPriceCents < startingTier.unitPriceCents ? (
                    <p className="font-mono text-[10px] font-bold text-emerald-700">
                      {formatUsdCents(bestVolumeTier.unitPriceCents)} ({bestVolumeTier.minQty.toLocaleString("en-US")}+)
                    </p>
                  ) : (
                    <p className="font-mono text-[10px] text-zinc-500">Tier 1 base</p>
                  )}
                </>
              ) : (
                <p className="mt-0.5 text-xs font-bold text-zinc-700">On Request</p>
              )}
            </div>
          </div>

          {/* Action Footer */}
          <div className="mt-2.5 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => openDetail(product.sku)}
              className="inline-flex flex-1 items-center justify-center rounded border border-zinc-300 bg-white px-2.5 py-2 text-xs font-bold text-zinc-800 transition hover:border-zinc-900 hover:bg-zinc-50"
            >
              Specs &amp; PDF
            </button>

            <Link
              href={`/products/${encodeURIComponent(product.sku)}`}
              title={`Open standalone technical page for ${product.sku}`}
              aria-label={`Open dedicated product page for ${product.name}`}
              className="inline-flex items-center justify-center rounded border border-zinc-200 bg-zinc-50 px-2.5 py-2 text-xs font-bold text-zinc-600 transition hover:border-zinc-900 hover:text-zinc-950"
            >
              ↗
            </Link>

            <button
              type="button"
              onClick={() => addLine(product)}
              className="inline-flex flex-1 items-center justify-center rounded bg-zinc-950 px-2.5 py-2 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#FF5500]"
            >
              + Add RFQ
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
