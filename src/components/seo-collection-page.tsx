import type { PpeSku } from "@/data/ppe-schema";
import Link from "next/link";
import {
  CATEGORY_META,
  formatStandardFull,
  formatUom,
  formatUsdCents,
  getBestVolumePriceTier,
  getStartingPriceTier,
  UI_COPY,
} from "./format";
import { ProductCard } from "./product-card";
import type { BreadcrumbItem } from "./product-json-ld";
import {
  CATEGORY_SEO_PAGES,
  CATEGORY_SLUG_BY_KEY,
  computeProcurementOverview,
  getRelatedCategoryPagesForProducts,
  getRelatedStandardPagesForProducts,
  STANDARD_SEO_PAGES,
} from "./seo";

interface SeoCollectionPageProps {
  readonly eyebrow: string;
  readonly h1: string;
  readonly lead: string;
  readonly technicalNote?: string;
  readonly breadcrumbs: readonly BreadcrumbItem[];
  readonly products: readonly PpeSku[];
  readonly activeCategorySlug?: string;
  readonly activeStandardSlug?: string;
}

export function SeoCollectionPage({
  eyebrow,
  h1,
  lead,
  technicalNote,
  breadcrumbs,
  products,
  activeCategorySlug,
  activeStandardSlug,
}: SeoCollectionPageProps) {
  const metrics = computeProcurementOverview(products);
  const matchingStandards = getRelatedStandardPagesForProducts(products);
  const matchingCategories = getRelatedCategoryPagesForProducts(products);

  const matchingStandardSlugs = new Set(matchingStandards.map((s) => s.slug));
  const otherStandards = STANDARD_SEO_PAGES.filter(
    (s) => s.slug !== activeStandardSlug && !matchingStandardSlugs.has(s.slug),
  );

  return (
    <main>
      {/* Hero & Single H1 Header */}
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-950 to-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.path} className="inline-flex items-center gap-2">
                    {index > 0 && <span aria-hidden="true" className="text-slate-600">/</span>}
                    {isLast ? (
                      <span aria-current="page" className="font-semibold text-orange-400">
                        {crumb.name}
                      </span>
                    ) : (
                      <Link href={crumb.path} className="transition hover:text-white">
                        {crumb.name}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-400">
            {eyebrow}
          </p>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            {h1}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {lead}
          </p>
          {technicalNote && (
            <p className="mt-2.5 max-w-3xl rounded-lg border border-slate-800 bg-slate-900/80 px-3.5 py-2.5 text-xs leading-relaxed text-slate-300">
              <strong className="font-mono text-slate-100">Technical Scope:</strong> {technicalNote}
            </p>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Concise B2B Procurement Overview */}
        <section
          aria-labelledby="procurement-overview-heading"
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
            <h2
              id="procurement-overview-heading"
              className="text-base font-bold tracking-tight text-slate-900 sm:text-lg"
            >
              B2B Export Procurement Overview
            </h2>
            <span className="font-mono text-xs text-slate-500">
              {metrics.skuCount} Certified {metrics.skuCount === 1 ? "SKU" : "SKUs"} · Direct Manufacturer Supply
            </span>
          </div>

          <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5">
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Minimum Order Quantity (MOQ)
              </dt>
              <dd className="mt-1 font-mono text-sm font-bold text-slate-900">
                {metrics.moqSummary}
              </dd>
              <p className="mt-1 text-[11px] text-slate-500">
                Aggregated per SKU across mixed sizes &amp; colours
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5">
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Production Lead Time
              </dt>
              <dd className="mt-1 font-mono text-sm font-bold text-slate-900">
                {metrics.leadTimeSummary}
              </dd>
              <p className="mt-1 text-[11px] text-slate-500">
                Export-ready packing with pre-shipment QC dossier
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5">
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Incoterms® 2020 &amp; Port
              </dt>
              <dd className="mt-1 font-mono text-sm font-bold text-slate-900">
                FOB · CIF · DDP
              </dd>
              <p className="mt-1 text-[11px] text-slate-500">
                Shipped from Cat Lai Port, Ho Chi Minh City (VNCLI)
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5">
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Indicative USD Public List
              </dt>
              <dd className="mt-1 font-mono text-sm font-bold text-emerald-700">
                {metrics.priceRangeSummary ?? "Quote on request"}
              </dd>
              <p className="mt-1 text-[11px] text-slate-500">
                CO / CQ compliance dossier selectable in RFQ drawer
              </p>
            </div>
          </dl>

          <p className="mt-4 text-xs leading-relaxed text-slate-600">
            {UI_COPY.indicativeDisclaimer}
          </p>
        </section>

        {/* Filtered SKU Grid */}
        <section aria-labelledby="filtered-skus-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="filtered-skus-heading"
              className="text-lg font-bold tracking-tight text-slate-900"
            >
              Certified Export Catalogue ({products.length} {products.length === 1 ? "SKU" : "SKUs"})
            </h2>
            <Link
              href="/#catalogue"
              className="font-mono text-xs font-semibold text-orange-600 hover:text-orange-700 hover:underline"
            >
              ← View Full Multi-Standard Catalogue
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.sku} product={product} />
            ))}
          </div>
        </section>

        {/* Direct SKU Specification & PDF Datasheet Crawl Table */}
        <section
          aria-labelledby="sku-spec-table-heading"
          className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
        >
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <h2
              id="sku-spec-table-heading"
              className="text-sm font-bold tracking-tight text-slate-900 sm:text-base"
            >
              Technical Specification Index &amp; Direct SKU Links
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50/70 font-mono text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-2.5">SKU &amp; Product Page</th>
                  <th className="px-4 py-2.5">Category</th>
                  <th className="px-4 py-2.5">Tested Standards</th>
                  <th className="px-4 py-2.5">MOQ &amp; Pack</th>
                  <th className="px-4 py-2.5">Starting / Best Tier</th>
                  <th className="px-4 py-2.5">Lead Time</th>
                  <th className="px-4 py-2.5">Datasheet</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {products.map((p) => {
                  const catMeta = CATEGORY_META[p.category];
                  const catSlug = CATEGORY_SLUG_BY_KEY[p.category];
                  const startTier = getStartingPriceTier(p);
                  const bestTier = getBestVolumePriceTier(p);

                  return (
                    <tr key={p.sku} className="hover:bg-slate-50/80">
                      <td className="px-4 py-3">
                        <Link
                          href={`/products/${encodeURIComponent(p.sku)}`}
                          className="font-mono font-bold text-orange-600 hover:underline"
                        >
                          {p.sku}
                        </Link>
                        <div className="mt-0.5 font-medium text-slate-900">
                          <Link
                            href={`/products/${encodeURIComponent(p.sku)}`}
                            className="hover:text-orange-600"
                          >
                            {p.name}
                          </Link>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          href={`/categories/${catSlug}`}
                          className="font-medium text-slate-700 hover:text-orange-600 hover:underline"
                        >
                          {catMeta.label}
                        </Link>
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-slate-700">
                        {p.standards.map((s) => formatStandardFull(s)).join(" · ")}
                      </td>
                      <td className="px-4 py-3 font-mono text-slate-800">
                        {p.moq.toLocaleString("en-US")} {formatUom(p.uom, p.moq)}{" "}
                        <span className="text-slate-500">(×{p.orderIncrement})</span>
                      </td>
                      <td className="px-4 py-3 font-mono text-slate-900">
                        {startTier ? (
                          <>
                            <span className="font-semibold">
                              {formatUsdCents(startTier.unitPriceCents)}
                            </span>
                            {bestTier && bestTier.unitPriceCents < startTier.unitPriceCents && (
                              <span className="block text-[11px] text-emerald-700">
                                to {formatUsdCents(bestTier.unitPriceCents)} ({bestTier.minQty.toLocaleString("en-US")}+)
                              </span>
                            )}
                          </>
                        ) : (
                          "On request"
                        )}
                      </td>
                      <td className="px-4 py-3 font-mono text-slate-800">{p.leadTimeDays} days</td>
                      <td className="px-4 py-3">
                        <a
                          href={p.datasheetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono font-semibold text-slate-800 hover:text-orange-600 hover:underline"
                        >
                          PDF ↗
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Internal Cross-Linking Hub: Related Standards & Categories */}
        <section
          aria-labelledby="related-taxonomy-heading"
          className="grid gap-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:grid-cols-2"
        >
          <div>
            <h2
              id="related-taxonomy-heading"
              className="text-sm font-bold uppercase tracking-wider text-slate-700"
            >
              Applicable &amp; Related Compliance Standards
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Browse certified PPE landing pages by international test standard:
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {matchingStandards.map((std) => {
                const isCurrent = std.slug === activeStandardSlug;
                return (
                  <li key={std.slug}>
                    <Link
                      href={`/standards/${std.slug}`}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                        isCurrent
                          ? "border-orange-600 bg-orange-600 text-white"
                          : "border-orange-200 bg-orange-50/70 text-slate-900 hover:border-orange-500 hover:bg-orange-50"
                      }`}
                    >
                      <span>{std.codeLabel}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                );
              })}
              {otherStandards.map((std) => (
                <li key={std.slug}>
                  <Link
                    href={`/standards/${std.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                  >
                    <span>{std.codeLabel}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
              VINATEX VN (VTGS) Export Categories
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Explore all head-to-toe industrial protection lines ({matchingCategories.length}{" "}
              {matchingCategories.length === 1 ? "category" : "categories"} matched on this page):
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {CATEGORY_SEO_PAGES.map((cat) => {
                const isCurrent = cat.slug === activeCategorySlug;
                const isMatched = matchingCategories.some((m) => m.slug === cat.slug);
                return (
                  <li key={cat.slug}>
                    <Link
                      href={`/categories/${cat.slug}`}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                        isCurrent
                          ? "border-slate-900 bg-slate-900 text-white"
                          : isMatched
                            ? "border-slate-300 bg-slate-100 text-slate-900 hover:border-orange-500"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-900"
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
