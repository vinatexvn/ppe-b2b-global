import { GeoTechnicalPage } from "@/components/geo/geo-technical-page";
import { canonicalUrl } from "@/components/seo";
import { resolveRobotsMetadata } from "@/components/seo-server";
import {
  findIndustryGeoBySlug,
  INDUSTRY_GEO_PAGES,
  type IndustryGeoSlug,
} from "@/data/geo-solutions";
import { findSku } from "@/data/ppe-schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamicParams = false;

interface IndustryGeoRouteProps {
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: IndustryGeoSlug }[] {
  return INDUSTRY_GEO_PAGES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: IndustryGeoRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const entry = findIndustryGeoBySlug(decoded);
  const pagePath = `/industries/${decoded}`;
  const robots = await resolveRobotsMetadata(pagePath);

  if (!entry) {
    return {
      title: "Không tìm thấy hồ sơ ngành",
      robots,
    };
  }

  const canonical = canonicalUrl(`/industries/${entry.slug}`);
  const primaryProduct = findSku(entry.relatedSkus[0]);
  const ogImage =
    primaryProduct?.images[0].url ??
    "/images/editorial/vtgs-district12-automated-garment-plant-panorama.webp";
  const ogAlt = primaryProduct?.images[0].alt ?? entry.h1;

  return {
    title: entry.title,
    description: entry.metaDescription,
    keywords: [...entry.seoKeywords],
    robots,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "article",
      locale: "vi_VN",
      url: canonical,
      siteName: "WORKX® × CÔNG TY TNHH VINATEX VN (VTGS)",
      title: `${entry.title} | WORKX® × VTGS`,
      description: entry.metaDescription,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${entry.title} | WORKX® × VTGS`,
      description: entry.metaDescription,
      images: [
        {
          url: ogImage,
          alt: ogAlt,
        },
      ],
    },
  };
}

export default async function IndustryGeoDetailPage({ params }: IndustryGeoRouteProps) {
  const { slug } = await params;
  const entry = findIndustryGeoBySlug(decodeURIComponent(slug));
  if (!entry) {
    notFound();
  }

  const pagePath = `/industries/${entry.slug}`;
  const breadcrumbs = [
    { name: "Trang chủ", path: "/" },
    { name: "Giải pháp BHLĐ theo 08 Ngành", path: "/industries" },
    { name: entry.sectorName, path: pagePath },
  ] as const;

  return (
    <GeoTechnicalPage
      kind="industry"
      entry={entry}
      breadcrumbs={breadcrumbs}
      pagePath={pagePath}
    />
  );
}
