import {
  CATEGORY_META,
  formatStandardFull,
} from "@/components/format";
import {
  ProductDetailBreadcrumbs,
  ProductDetailContent,
} from "@/components/product-detail-view";
import { BreadcrumbJsonLd, ProductJsonLd } from "@/components/product-json-ld";
import { canonicalUrl, CATEGORY_SLUG_BY_KEY } from "@/components/seo";
import { resolveRobotsMetadata } from "@/components/seo-server";
import { CATALOGUE, findSku } from "@/data/ppe-schema";
import type { Metadata } from "next";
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

  const ogDescription = `${product.description} Standards: ${standardsSummary}. MOQ: ${product.moq.toLocaleString("en-US")}${product.uom} · B2B Quote on Request · ${product.leadTimeDays}-day lead time · FOB/CIF/DDP Cat Lai (VNCLI).`;
  const canonical = canonicalUrl(`/products/${encodeURIComponent(product.sku)}`);
  const primaryPhoto = product.images[0];
  const ogImagePath = primaryPhoto.url;
  const ogImageAlt = primaryPhoto.alt;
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
          width: primaryPhoto.width,
          height: primaryPhoto.height,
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
      <ProductDetailBreadcrumbs product={product} />

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <ProductDetailContent product={product} />
      </div>
    </main>
  );
}
