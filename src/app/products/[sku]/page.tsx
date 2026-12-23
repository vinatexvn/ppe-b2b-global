import {
  CATEGORY_META,
  formatCentsPlainDecimal,
  formatStandardFull,
  formatUom,
  formatUsdCents,
  getStartingPriceTier,
} from "@/components/format";
import { ProductDetailContent } from "@/components/product-detail-view";
import { BreadcrumbJsonLd, ProductJsonLd } from "@/components/product-json-ld";
import { canonicalUrl, CATEGORY_SLUG_BY_KEY } from "@/components/seo";
import { resolveRobotsMetadata } from "@/components/seo-server";
import { CATALOGUE, findSku } from "@/data/ppe-schema";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = false;

interface ProductPageProps {
  readonly params: Promise<{ sku: string }>;
}

export function generateStaticParams(): { sku: string }[] {
  return CATALOGUE.map((item) => ({ sku: item.sku }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { sku } = await params;
  const product = findSku(decodeURIComponent(sku));
  const robots = await resolveRobotsMetadata();

  if (!product) {
    return {
      title: "Product Not Found",
      robots,
    };
  }

  const catLabel = CATEGORY_META[product.category].label;
  const standardsSummary = product.standards.map((s) => formatStandardFull(s)).join(", ");
  const startingTier = getStartingPriceTier(product);
  const priceSnippet = startingTier
    ? `Starting at ${formatUsdCents(startingTier.unitPriceCents)}/${product.uom} (EXW list)`
    : "B2B Quote on Request";

  const ogDescription = `${product.description} Standards: ${standardsSummary}. MOQ ${product.moq.toLocaleString("en-US")} ${formatUom(product.uom, product.moq)} · ${priceSnippet} · ${product.leadTimeDays}-day lead time · FOB/CIF/DDP Cat Lai (VNCLI).`;
  const canonical = canonicalUrl(`/products/${encodeURIComponent(product.sku)}`);
  const ogImagePath = `/og/${encodeURIComponent(product.sku)}.png`;
  const ogImageAlt = `${product.name} (${product.sku}) – VINATEX VN (VTGS) Export Specification`;
  const pageTitle = `${product.name} (${product.sku})`;

  return {
    title: pageTitle,
    description: ogDescription,
    robots,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: "VINATEX VN (VTGS) – Industrial PPE & Workwear Export",
      title: `${pageTitle} | ${catLabel} – VINATEX VN (VTGS)`,
      description: ogDescription,
      images: [
        {
          url: ogImagePath,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | VINATEX VN (VTGS) B2B PPE`,
      description: ogDescription,
      images: [
        {
          url: ogImagePath,
          alt: ogImageAlt,
        },
      ],
    },
    other: {
      "product:retailer_item_id": product.sku,
      "product:category": catLabel,
      "product:availability": "in stock",
      ...(startingTier !== null && {
        "product:price:amount": formatCentsPlainDecimal(startingTier.unitPriceCents),
        "product:price:currency": product.currency,
      }),
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { sku } = await params;
  const product = findSku(decodeURIComponent(sku));
  if (!product) {
    notFound();
  }

  const catLabel = CATEGORY_META[product.category].label;
  const catSlug = CATEGORY_SLUG_BY_KEY[product.category];
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: catLabel, path: `/categories/${catSlug}` },
    { name: `${product.name} (${product.sku})`, path: `/products/${encodeURIComponent(product.sku)}` },
  ] as const;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <ProductJsonLd product={product} />
      <BreadcrumbJsonLd items={breadcrumbs} />

      <nav aria-label="Breadcrumb" className="mb-4">
        <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500">
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return (
              <li key={crumb.path} className="inline-flex items-center gap-2">
                {index > 0 && (
                  <span aria-hidden="true" className="text-slate-400">
                    /
                  </span>
                )}
                {isLast ? (
                  <span aria-current="page" className="font-semibold text-slate-900">
                    {crumb.name}
                  </span>
                ) : (
                  <Link href={crumb.path} className="transition hover:text-orange-600 hover:underline">
                    {crumb.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <ProductDetailContent product={product} />
      </div>
    </main>
  );
}
