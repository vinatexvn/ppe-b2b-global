import {
  BreadcrumbJsonLd,
  CatalogueItemListJsonLd,
} from "@/components/product-json-ld";
import {
  canonicalUrl,
  CATEGORY_SEO_PAGES,
  computeProcurementOverview,
  findCategorySeoBySlug,
  getProductsForCategory,
  type CategorySlug,
} from "@/components/seo";
import { SeoCollectionPage } from "@/components/seo-collection-page";
import { resolveRobotsMetadata } from "@/components/seo-server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamicParams = false;

interface CategoryPageProps {
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: CategorySlug }[] {
  return CATEGORY_SEO_PAGES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = findCategorySeoBySlug(decodeURIComponent(slug));
  const robots = await resolveRobotsMetadata();

  if (!entry) {
    return {
      title: "Category Not Found",
      robots,
    };
  }

  const products = getProductsForCategory(entry.category);
  const metrics = computeProcurementOverview(products);
  const canonical = canonicalUrl(`/categories/${entry.slug}`);

  return {
    title: entry.title,
    description: entry.metaDescription,
    robots,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: "VINATEX VN (VTGS) – Industrial PPE & Workwear Export",
      title: `${entry.title} | VINATEX VN (VTGS)`,
      description: entry.metaDescription,
      images: [
        {
          url: metrics.primaryOgImage,
          width: 1200,
          height: 630,
          alt: metrics.primaryOgAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${entry.title} | VINATEX VN (VTGS)`,
      description: entry.metaDescription,
      images: [
        {
          url: metrics.primaryOgImage,
          alt: metrics.primaryOgAlt,
        },
      ],
    },
  };
}

export default async function CategoryLandingPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const entry = findCategorySeoBySlug(decodeURIComponent(slug));
  if (!entry) {
    notFound();
  }

  const products = getProductsForCategory(entry.category);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: entry.label, path: `/categories/${entry.slug}` },
  ] as const;

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <CatalogueItemListJsonLd
        catalogue={products}
        name={`VINATEX VN (VTGS) ${entry.label} – B2B Export Catalogue`}
      />
      <SeoCollectionPage
        eyebrow={`B2B PPE EXPORT CATEGORY · ${entry.label.toUpperCase()}`}
        h1={entry.h1}
        lead={entry.overviewLead}
        breadcrumbs={breadcrumbs}
        products={products}
        activeCategorySlug={entry.slug}
      />
    </>
  );
}
