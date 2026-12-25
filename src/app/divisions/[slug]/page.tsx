import { GeoTechnicalPage } from "@/components/geo/geo-technical-page";
import { canonicalUrl } from "@/components/seo";
import { resolveRobotsMetadata } from "@/components/seo-server";
import {
  B2B_DIVISION_PAGES,
  findDivisionGeoBySlug,
  type DivisionSlug,
} from "@/data/geo-solutions";
import { findSku } from "@/data/ppe-schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamicParams = false;

interface DivisionGeoRouteProps {
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: DivisionSlug }[] {
  return B2B_DIVISION_PAGES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: DivisionGeoRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const entry = findDivisionGeoBySlug(decoded);
  const pagePath = `/divisions/${decoded}`;
  const robots = await resolveRobotsMetadata(pagePath);

  if (!entry) {
    return {
      title: "Không tìm thấy mảng cung ứng",
      robots,
    };
  }

  const canonical = canonicalUrl(`/divisions/${entry.slug}`);
  const primaryProduct = findSku(entry.relatedSkus[0]);
  const ogImage =
    primaryProduct?.images[0].url ??
    "/images/editorial/vtgs-district12-automated-garment-plant-panorama.webp";
  const ogAlt = primaryProduct?.images[0].alt ?? entry.h1;

  return {
    title: entry.title,
    description: entry.metaDescription,
    robots,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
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

export default async function DivisionGeoDetailPage({ params }: DivisionGeoRouteProps) {
  const { slug } = await params;
  const entry = findDivisionGeoBySlug(decodeURIComponent(slug));
  if (!entry) {
    notFound();
  }

  const pagePath = `/divisions/${entry.slug}`;
  const breadcrumbs = [
    { name: "Trang chủ", path: "/" },
    { name: "03 Mảng Cung Ứng B2B", path: "/divisions" },
    { name: entry.shortLabel, path: pagePath },
  ] as const;

  return (
    <GeoTechnicalPage
      kind="division"
      entry={entry}
      breadcrumbs={breadcrumbs}
      pagePath={pagePath}
    />
  );
}
