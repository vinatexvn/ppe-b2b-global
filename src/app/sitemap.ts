import { EDITORIAL_ARTICLES } from "@/components/brand-content";
import {
  canonicalUrl,
  CATEGORY_SEO_PAGES,
  STANDARD_SEO_PAGES,
} from "@/components/seo";
import { B2B_DIVISION_PAGES, INDUSTRY_GEO_PAGES } from "@/data/geo-solutions";
import { CATALOGUE } from "@/data/ppe-schema";
import type { MetadataRoute } from "next";

const CATALOGUE_LAST_MODIFIED = new Date("2026-12-25T00:00:00.000Z");

export interface ClusteredSitemapGroups {
  /** Cluster 1: Homepage + 3 Core B2B Supply Divisions (TH Textile Fabrics, VTGS/WORKX Garment Mfg, WORKX Safety Equipment). */
  readonly coreAndDivisions: MetadataRoute.Sitemap;
  /** Cluster 2: Industry Solutions Hub + 8 Verified Industry Risk GEO Pages. */
  readonly industrySolutions: MetadataRoute.Sitemap;
  /** Cluster 3: 6 Separated Product Categories, 8 Compliance Standards & 6 Factory Insights. */
  readonly categoriesStandardsAndInsights: MetadataRoute.Sitemap;
  /** Cluster 4: 140 Individual WORKX® Studio Product SKU Pages. */
  readonly products: MetadataRoute.Sitemap;
}

export function buildClusteredSitemap(): ClusteredSitemapGroups {
  const coreAndDivisions: MetadataRoute.Sitemap = [
    {
      url: canonicalUrl("/"),
      lastModified: CATALOGUE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: canonicalUrl("/divisions"),
      lastModified: CATALOGUE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...B2B_DIVISION_PAGES.map((division) => ({
      url: canonicalUrl(`/divisions/${division.slug}`),
      lastModified: CATALOGUE_LAST_MODIFIED,
      changeFrequency: "weekly" as const,
      priority: 0.95,
    })),
  ];

  const industrySolutions: MetadataRoute.Sitemap = [
    {
      url: canonicalUrl("/industries"),
      lastModified: CATALOGUE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...INDUSTRY_GEO_PAGES.map((industry) => ({
      url: canonicalUrl(`/industries/${industry.slug}`),
      lastModified: CATALOGUE_LAST_MODIFIED,
      changeFrequency: "weekly" as const,
      priority: 0.92,
    })),
  ];

  const categoriesStandardsAndInsights: MetadataRoute.Sitemap = [
    ...CATEGORY_SEO_PAGES.map((category) => ({
      url: canonicalUrl(`/categories/${category.slug}`),
      lastModified: CATALOGUE_LAST_MODIFIED,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    })),
    ...STANDARD_SEO_PAGES.map((standard) => ({
      url: canonicalUrl(`/standards/${standard.slug}`),
      lastModified: CATALOGUE_LAST_MODIFIED,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    {
      url: canonicalUrl("/insights"),
      lastModified: CATALOGUE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.88,
    },
    ...EDITORIAL_ARTICLES.map((article) => ({
      url: canonicalUrl(`/insights/${article.id}`),
      lastModified: new Date(`${article.publishedIso}T00:00:00.000Z`),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];

  const products: MetadataRoute.Sitemap = CATALOGUE.map((product) => ({
    url: canonicalUrl(`/products/${encodeURIComponent(product.sku)}`),
    lastModified: CATALOGUE_LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return {
    coreAndDivisions,
    industrySolutions,
    categoriesStandardsAndInsights,
    products,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const groups = buildClusteredSitemap();
  return [
    ...groups.coreAndDivisions,
    ...groups.industrySolutions,
    ...groups.categoriesStandardsAndInsights,
    ...groups.products,
  ];
}
