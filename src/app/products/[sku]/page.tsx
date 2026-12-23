import {
  CATEGORY_META,
  formatCentsPlainDecimal,
  formatStandardFull,
  formatUom,
  formatUsdCents,
  getStartingPriceTier,
} from "@/components/format";
import { ProductDetailContent } from "@/components/product-detail-view";
import { ProductJsonLd } from "@/components/product-json-ld";
import { CATALOGUE, findSku } from "@/data/ppe-schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface ProductPageProps {
  readonly params: Promise<{ sku: string }>;
}

export function generateStaticParams(): { sku: string }[] {
  return CATALOGUE.map((item) => ({ sku: item.sku }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { sku } = await params;
  const product = findSku(decodeURIComponent(sku));
  if (!product) {
    return { title: "Product Not Found" };
  }

  const catLabel = CATEGORY_META[product.category].label;
  const standardsSummary = product.standards.map((s) => formatStandardFull(s)).join(", ");
  const startingTier = getStartingPriceTier(product);
  const priceSnippet = startingTier
    ? `Starting at ${formatUsdCents(startingTier.unitPriceCents)}/${product.uom} (list price)`
    : "B2B Quote on Request";

  const ogDescription = `${product.description} Standards: ${standardsSummary}. MOQ ${product.moq.toLocaleString("en-US")} ${formatUom(product.uom, product.moq)} · ${priceSnippet} · ${product.leadTimeDays}-day lead time.`;
  const canonicalPath = `/products/${encodeURIComponent(product.sku)}`;
  const ogImagePath = `/og/${encodeURIComponent(product.sku)}.png`;
  const pageTitle = `${product.name} (${product.sku})`;

  return {
    title: pageTitle,
    description: ogDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonicalPath,
      siteName: "WORKX® Industrial PPE – VINATEX VN",
      title: `${pageTitle} | ${catLabel} – WORKX® B2B PPE`,
      description: ogDescription,
      images: [
        {
          url: ogImagePath,
          width: 1200,
          height: 630,
          alt: `${product.name} (${product.sku}) – Certified Industrial PPE Specification`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | WORKX® B2B Industrial PPE`,
      description: ogDescription,
      images: [ogImagePath],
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

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <ProductJsonLd product={product} />
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <ProductDetailContent product={product} />
      </div>
    </main>
  );
}
