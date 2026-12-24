import {
  EDITORIAL_ARTICLES,
  findEditorialArticleBySlug,
} from "@/components/brand-content";
import { InsightDetailClient } from "@/components/editorial-insights";
import { CATEGORY_META } from "@/components/format";
import {
  BreadcrumbJsonLd,
  TechArticleJsonLd,
} from "@/components/product-json-ld";
import { canonicalUrl } from "@/components/seo";
import { resolveRobotsMetadata } from "@/components/seo-server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamicParams = false;

interface InsightDetailPageProps {
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return EDITORIAL_ARTICLES.map((article) => ({ slug: article.id }));
}

export async function generateMetadata({
  params,
}: InsightDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = findEditorialArticleBySlug(decodeURIComponent(slug));
  const robots = await resolveRobotsMetadata();

  if (!article) {
    return {
      title: "Article Not Found",
      robots,
    };
  }

  const canonical = canonicalUrl(`/insights/${article.id}`);

  return {
    title: article.seoTitle,
    description: article.metaDescription,
    keywords: [...article.seoKeywords],
    robots,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: canonical,
      siteName: "WORKX® × VINATEX VN (VTGS) – Industrial Workwear & Safety Footwear",
      title: article.seoTitle,
      description: article.metaDescription,
      publishedTime: `${article.publishedIso}T00:00:00.000Z`,
      section: CATEGORY_META[article.targetCategory].label,
      tags: [...article.seoKeywords],
      images: article.gallery.map((g) => ({
        url: g.url,
        width: 1440,
        height: 900,
        alt: g.alt,
      })),
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.metaDescription,
      images: [
        {
          url: article.image,
          alt: article.imageAlt,
        },
      ],
    },
  };
}

export default async function InsightDetailPage({ params }: InsightDetailPageProps) {
  const { slug } = await params;
  const article = findEditorialArticleBySlug(decodeURIComponent(slug));
  if (!article) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Factory & B2B Insights", path: "/insights" },
    { name: article.programCode, path: `/insights/${article.id}` },
  ] as const;

  return (
    <main className="bg-[#F3F4F6] pb-16">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <TechArticleJsonLd article={article} />
      <InsightDetailClient slug={article.id} />
    </main>
  );
}
