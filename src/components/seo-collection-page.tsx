"use client";

import type { PpeSku } from "@/data/ppe-schema";
import Link from "next/link";
import {
  EU_SHOE_SIZE_CHART,
  FOOTWEAR_ANATOMY_LAYERS,
  WORKWEAR_SIZE_CHART,
} from "./brand-content";
import { CollectionInteractiveCatalog } from "./collection-interactive-catalog";
import { formatStandardFull } from "./format";
import { useLanguage } from "./i18n/language-context";
import type { BreadcrumbItem } from "./product-json-ld";
import {
  CATEGORY_SEO_PAGES,
  CATEGORY_SLUG_BY_KEY,
  computeProcurementOverview,
  findCategorySeoBySlug,
  findStandardSeoBySlug,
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
  const {
    ui,
    categoryMeta,
    localizeProduct,
    localizeCategorySeo,
    localizeStandardSeo,
  } = useLanguage();

  const catEntry = activeCategorySlug ? findCategorySeoBySlug(activeCategorySlug) : undefined;
  const stdEntry = activeStandardSlug ? findStandardSeoBySlug(activeStandardSlug) : undefined;

  const localizedCatSeo = catEntry ? localizeCategorySeo(catEntry.slug) : null;
  const localizedStdSeo = stdEntry ? localizeStandardSeo(stdEntry.slug) : null;

  const displayEyebrow = localizedCatSeo?.eyebrow ?? localizedStdSeo?.eyebrow ?? eyebrow;
  const displayH1 = localizedCatSeo?.h1 ?? localizedStdSeo?.h1 ?? h1;
  const displayLead = localizedCatSeo?.overviewLead ?? localizedStdSeo?.lead ?? lead;
  const displayTechnicalNote = localizedStdSeo?.technicalScope ?? technicalNote;

  const displayBreadcrumbs = breadcrumbs.map((crumb, idx) => {
    if (idx === 0) return { ...crumb, name: ui.nav.homeBreadcrumb };
    if (idx === breadcrumbs.length - 1) {
      if (catEntry) {
        return { ...crumb, name: categoryMeta[catEntry.category].label };
      }
      if (localizedStdSeo) {
        return { ...crumb, name: localizedStdSeo.breadcrumbLabel };
      }
    }
    return crumb;
  });

  const metrics = computeProcurementOverview(products);
  const matchingStandards = getRelatedStandardPagesForProducts(products);
  const matchingCategories = getRelatedCategoryPagesForProducts(products);

  const matchingStandardSlugs = new Set(matchingStandards.map((s) => s.slug));
  const otherStandards = STANDARD_SEO_PAGES.filter(
    (s) => s.slug !== activeStandardSlug && !matchingStandardSlugs.has(s.slug),
  );

  const isFootwearHub = activeCategorySlug === "safety-footwear";
  const isWorkwearHub = activeCategorySlug === "protective-clothing";

  return (
    <main>
      {/* MASCOT / Strauss Carbon Industrial Hero & Single H1 */}
      <section className="bg-industrial-grid border-b border-zinc-800 bg-[#0B0D11] text-white">
        <div className="h-1 w-full bg-gradient-to-r from-[#FF5500] via-amber-400 to-[#FF5500]" />
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-400">
              {displayBreadcrumbs.map((crumb, index) => {
                const isLast = index === displayBreadcrumbs.length - 1;
                return (
                  <li key={crumb.path} className="inline-flex items-center gap-2">
                    {index > 0 && (
                      <span aria-hidden="true" className="text-zinc-600">
                        /
                      </span>
                    )}
                    {isLast ? (
                      <span aria-current="page" className="font-bold text-[#FF5500]">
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

          <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
            {displayEyebrow}
          </p>
          <h1 className="mt-2 text-2xl font-black uppercase tracking-tight text-white sm:text-4xl">
            {displayH1}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            {displayLead}
          </p>
          {displayTechnicalNote && (
            <p className="mt-3 max-w-3xl rounded border border-zinc-800 bg-zinc-900/85 px-3.5 py-2.5 text-xs leading-relaxed text-zinc-300">
              <strong className="font-mono text-white">{ui.collection.standardScopeLabel}</strong>{" "}
              {displayTechnicalNote}
            </p>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Concise B2B Procurement Overview */}
        <section
          aria-labelledby="procurement-overview-heading"
          className="rounded-xl border border-zinc-200 bg-white p-5 shadow-2xs sm:p-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-100 pb-3">
            <h2
              id="procurement-overview-heading"
              className="text-base font-black uppercase tracking-tight text-zinc-950 sm:text-lg"
            >
              {ui.collection.overviewHeading}
            </h2>
            <span className="font-mono text-xs font-semibold text-zinc-500">
              {metrics.skuCount} {ui.filter.skus} · {ui.collection.directFactorySupply}
            </span>
          </div>

          <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-zinc-200 bg-zinc-50/90 p-3.5">
              <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                {ui.detail.moqRow}
              </dt>
              <dd className="mt-1 font-mono text-sm font-extrabold text-zinc-950">
                {metrics.moqSummary}
              </dd>
              <p className="mt-1 text-[11px] text-zinc-500">{ui.collection.moqCardNote}</p>
            </div>

            <div className="rounded-lg border border-zinc-200 bg-zinc-50/90 p-3.5">
              <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                {ui.collection.leadTimeCardTitle}
              </dt>
              <dd className="mt-1 font-mono text-sm font-extrabold text-zinc-950">
                {metrics.leadTimeSummary}
              </dd>
              <p className="mt-1 text-[11px] text-zinc-500">{ui.collection.leadTimeCardNote}</p>
            </div>

            <div className="rounded-lg border border-zinc-200 bg-zinc-50/90 p-3.5">
              <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                Incoterms® 2020
              </dt>
              <dd className="mt-1 font-mono text-sm font-extrabold text-zinc-950">
                FOB · CIF · DDP
              </dd>
              <p className="mt-1 text-[11px] text-zinc-500">{ui.collection.incotermsCardNote}</p>
            </div>

            <div className="rounded-lg border border-zinc-200 bg-zinc-50/90 p-3.5">
              <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                {ui.detail.quoteBasisLabel}
              </dt>
              <dd className="mt-1 font-mono text-sm font-extrabold text-zinc-950">
                {ui.detail.quoteOnRequest}
              </dd>
              <p className="mt-1 text-[11px] text-zinc-500">{ui.collection.quoteCardNote}</p>
            </div>
          </dl>
        </section>

        {/* Interactive Strauss Footwear Finder / MASCOT Workwear Series Finder + Paginated Grid */}
        <CollectionInteractiveCatalog
          products={products}
          activeCategorySlug={activeCategorySlug}
        />

        {/* Dedicated Engelbert Strauss-Style Safety Footwear Engineering & EU 34–47 Size Matrix */}
        {isFootwearHub && (
          <section
            aria-labelledby="footwear-engineering-guide-heading"
            className="space-y-6 rounded-xl border border-zinc-200 bg-white p-5 shadow-2xs sm:p-6"
          >
            <div className="border-b border-zinc-100 pb-3">
              <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#FF5500]">
                {ui.collection.footwearGuideEyebrow}
              </p>
              <h2
                id="footwear-engineering-guide-heading"
                className="mt-1 text-lg font-black uppercase tracking-tight text-zinc-950"
              >
                {ui.collection.footwearGuideHeading}
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FOOTWEAR_ANATOMY_LAYERS.map((layer, idx) => {
                const layerCopy = ui.home.anatomyLayers[idx] ?? layer;
                return (
                  <div
                    key={layer.step}
                    className="rounded-lg border border-zinc-200 bg-[#F8F9FA] p-3.5"
                  >
                    <span className="rounded-xs bg-[#FF5500] px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                      {layer.step} · {layerCopy.code}
                    </span>
                    <h3 className="mt-2 text-xs font-extrabold text-zinc-950">{layerCopy.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600">{layerCopy.detail}</p>
                  </div>
                );
              })}
            </div>

            <div className="overflow-x-auto rounded-lg border border-zinc-200">
              <table className="w-full text-center font-mono text-xs">
                <thead className="border-b border-zinc-200 bg-zinc-950 text-white">
                  <tr>
                    <th className="px-3 py-2 text-left">{ui.collection.euSizeCol}</th>
                    {EU_SHOE_SIZE_CHART.map((row) => (
                      <th key={row.eu} className="px-2.5 py-2">
                        {row.eu}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white text-zinc-800">
                  <tr>
                    <th className="bg-zinc-50 px-3 py-2 text-left font-bold text-zinc-700">
                      {ui.collection.footMmCol}
                    </th>
                    {EU_SHOE_SIZE_CHART.map((row) => (
                      <td key={row.eu} className="border-l border-zinc-100 px-2.5 py-2">
                        {row.mm}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Dedicated MASCOT-Style Workwear Reference Size Matrix (S–4XL) */}
        {isWorkwearHub && (
          <section
            aria-labelledby="workwear-size-guide-heading"
            className="space-y-4 rounded-xl border border-zinc-200 bg-white p-5 shadow-2xs sm:p-6"
          >
            <div>
              <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#FF5500]">
                {ui.collection.workwearSizeEyebrow}
              </p>
              <h2
                id="workwear-size-guide-heading"
                className="mt-1 text-lg font-black uppercase tracking-tight text-zinc-950"
              >
                {ui.collection.workwearSizeHeading}
              </h2>
            </div>

            <div className="overflow-x-auto rounded-lg border border-zinc-200">
              <table className="w-full text-left font-mono text-xs">
                <thead className="border-b border-zinc-200 bg-zinc-950 text-white">
                  <tr>
                    <th className="px-4 py-2.5">{ui.collection.sizeCol}</th>
                    <th className="px-4 py-2.5">{ui.collection.heightCol}</th>
                    <th className="px-4 py-2.5">{ui.collection.weightCol}</th>
                    <th className="px-4 py-2.5">{ui.collection.chestCol}</th>
                    <th className="px-4 py-2.5">{ui.collection.waistCol}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 bg-white text-zinc-800">
                  {WORKWEAR_SIZE_CHART.map((row) => (
                    <tr key={row.size} className="hover:bg-zinc-50">
                      <td className="px-4 py-2 font-extrabold text-zinc-950">{row.size}</td>
                      <td className="px-4 py-2">{row.heightCm}</td>
                      <td className="px-4 py-2">{row.weightKg}</td>
                      <td className="px-4 py-2">{row.chestCm}</td>
                      <td className="px-4 py-2">{row.waistCm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Direct SKU Specification & PDF Datasheet Crawl Table */}
        <section
          aria-labelledby="sku-spec-table-heading"
          className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xs"
        >
          <div className="border-b border-zinc-200 bg-zinc-950 px-5 py-3.5 text-white">
            <h2
              id="sku-spec-table-heading"
              className="font-mono text-xs font-extrabold uppercase tracking-wider sm:text-sm"
            >
              {ui.collection.indexTableHeading} ({products.length} {ui.filter.skus})
            </h2>
          </div>

          <div className="max-h-[460px] overflow-auto">
            <table className="w-full text-left text-xs">
              <thead className="sticky top-0 border-b border-zinc-200 bg-zinc-100 font-mono text-[11px] uppercase text-zinc-600">
                <tr>
                  <th className="px-4 py-2.5">{ui.collection.colSkuProduct}</th>
                  <th className="px-4 py-2.5">{ui.collection.colDivision}</th>
                  <th className="px-4 py-2.5">{ui.collection.colStandards}</th>
                  <th className="px-4 py-2.5">{ui.collection.colMoqPack}</th>
                  <th className="px-4 py-2.5">{ui.collection.colLead}</th>
                  <th className="px-4 py-2.5">{ui.collection.colDatasheet}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {products.map((p) => {
                  const catMeta = categoryMeta[p.category];
                  const catSlug = CATEGORY_SLUG_BY_KEY[p.category];
                  const loc = localizeProduct(p);

                  return (
                    <tr key={p.sku} className="hover:bg-zinc-50">
                      <td className="px-4 py-2.5">
                        <Link
                          href={`/products/${encodeURIComponent(p.sku)}`}
                          className="font-mono font-extrabold text-[#FF5500] hover:underline"
                        >
                          {p.sku}
                        </Link>
                        <div className="mt-0.5 font-semibold text-zinc-900">
                          <Link
                            href={`/products/${encodeURIComponent(p.sku)}`}
                            className="hover:text-[#FF5500]"
                          >
                            {loc.name}
                          </Link>
                        </div>
                      </td>
                      <td className="px-4 py-2.5">
                        <Link
                          href={`/categories/${catSlug}`}
                          className="font-medium text-zinc-700 hover:text-[#FF5500] hover:underline"
                        >
                          {catMeta.label}
                        </Link>
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[11px] text-zinc-700">
                        {p.standards.map((s) => formatStandardFull(s)).join(" · ")}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-zinc-800">
                        <span className="font-bold text-zinc-950">
                          MOQ: {p.moq.toLocaleString("en-US")}
                          {p.uom}
                        </span>{" "}
                        <span className="text-zinc-500">(×{p.orderIncrement})</span>
                      </td>
                      <td className="px-4 py-2.5 font-mono text-zinc-800">
                        {p.leadTimeDays}
                        {ui.card.daysShort}
                      </td>
                      <td className="px-4 py-2.5">
                        <a
                          href={p.datasheetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono font-bold text-zinc-900 hover:text-[#FF5500] hover:underline"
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

        {/* Internal Cross-Linking Hub */}
        <section
          aria-labelledby="related-taxonomy-heading"
          className="grid gap-6 rounded-xl border border-zinc-200 bg-white p-5 shadow-2xs sm:p-6 lg:grid-cols-2"
        >
          <div>
            <h2
              id="related-taxonomy-heading"
              className="font-mono text-xs font-extrabold uppercase tracking-wider text-zinc-800"
            >
              {ui.collection.relatedStandardsHeading}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {matchingStandards.map((std) => {
                const isCurrent = std.slug === activeStandardSlug;
                return (
                  <li key={std.slug}>
                    <Link
                      href={`/standards/${std.slug}`}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 font-mono text-xs font-bold transition ${
                        isCurrent
                          ? "border-[#FF5500] bg-[#FF5500] text-white"
                          : "border-orange-200 bg-orange-50/70 text-zinc-900 hover:border-[#FF5500]"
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
                    className="inline-flex items-center gap-1.5 rounded border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-950"
                  >
                    <span>{std.codeLabel}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-extrabold uppercase tracking-wider text-zinc-800">
              {ui.collection.matchedDivisionsHeading} ({matchingCategories.length}{" "}
              {ui.collection.matchedWord})
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {CATEGORY_SEO_PAGES.map((cat) => {
                const isCurrent = cat.slug === activeCategorySlug;
                const isMatched = matchingCategories.some((m) => m.slug === cat.slug);
                return (
                  <li key={cat.slug}>
                    <Link
                      href={`/categories/${cat.slug}`}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-bold transition ${
                        isCurrent
                          ? "border-zinc-950 bg-zinc-950 text-white"
                          : isMatched
                            ? "border-zinc-300 bg-zinc-100 text-zinc-900 hover:border-[#FF5500]"
                            : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400"
                      }`}
                    >
                      <span>{categoryMeta[cat.category].label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <p className="text-xs leading-relaxed text-zinc-500">{ui.home.indicativeDisclaimer}</p>
      </div>
    </main>
  );
}
