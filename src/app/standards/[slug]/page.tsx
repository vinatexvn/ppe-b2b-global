import {
  BreadcrumbJsonLd,
  CatalogueItemListJsonLd,
} from "@/components/product-json-ld";
import {
  canonicalUrl,
  computeProcurementOverview,
  findStandardSeoBySlug,
  getProductsForStandard,
  STANDARD_SEO_PAGES,
  type StandardSlug,
} from "@/components/seo";
import { SeoCollectionPage } from "@/components/seo-collection-page";
import { resolveRobotsMetadata } from "@/components/seo-server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamicParams = false;

interface StandardPageProps {
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: StandardSlug }[] {
  return STANDARD_SEO_PAGES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: StandardPageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = findStandardSeoBySlug(decodeURIComponent(slug));
  const robots = await resolveRobotsMetadata();

  if (!entry) {
    return {
      title: "Standard Not Found",
      robots,
    };
  }

  const products = getProductsForStandard(entry.filterId);
  const metrics = computeProcurementOverview(products);
  const canonical = canonicalUrl(`/standards/${entry.slug}`);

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

export default async function StandardLandingPage({ params }: StandardPageProps) {
  const { slug } = await params;
  const entry = findStandardSeoBySlug(decodeURIComponent(slug));
  if (!entry) {
    notFound();
  }

  const products = getProductsForStandard(entry.filterId);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: `${entry.codeLabel} Certified PPE`, path: `/standards/${entry.slug}` },
  ] as const;

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <CatalogueItemListJsonLd
        catalogue={products}
        name={`VINATEX VN (VTGS) ${entry.codeLabel} Certified Industrial PPE`}
      />
      <SeoCollectionPage
        eyebrow={`COMPLIANCE STANDARD · ${entry.codeLabel.toUpperCase()} B2B EXPORT`}
        h1={entry.h1}
        lead={entry.metaDescription}
        technicalNote={entry.technicalScope}
        breadcrumbs={breadcrumbs}
        products={products}
        activeStandardSlug={entry.slug}
      />
    </>
  );
}
