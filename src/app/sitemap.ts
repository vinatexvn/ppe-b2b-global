import { EDITORIAL_ARTICLES } from "@/components/brand-content";
import {
  canonicalUrl,
  CATEGORY_SEO_PAGES,
  STANDARD_SEO_PAGES,
} from "@/components/seo";
import { CATALOGUE } from "@/data/ppe-schema";
import type { MetadataRoute } from "next";

const CATALOGUE_LAST_MODIFIED = new Date("2026-12-24T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const homeEntry: MetadataRoute.Sitemap[number] = {
    url: canonicalUrl("/"),
    lastModified: CATALOGUE_LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 1.0,
  };

  const insightsHubEntry: MetadataRoute.Sitemap[number] = {
    url: canonicalUrl("/insights"),
    lastModified: CATALOGUE_LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
  };

  const insightArticleEntries: MetadataRoute.Sitemap = EDITORIAL_ARTICLES.map((article) => ({
    url: canonicalUrl(`/insights/${article.id}`),
    lastModified: new Date(`${article.publishedIso}T00:00:00.000Z`),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const categoryEntries: MetadataRoute.Sitemap = CATEGORY_SEO_PAGES.map((category) => ({
    url: canonicalUrl(`/categories/${category.slug}`),
    lastModified: CATALOGUE_LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const standardEntries: MetadataRoute.Sitemap = STANDARD_SEO_PAGES.map((standard) => ({
    url: canonicalUrl(`/standards/${standard.slug}`),
    lastModified: CATALOGUE_LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const productEntries: MetadataRoute.Sitemap = CATALOGUE.map((product) => ({
    url: canonicalUrl(`/products/${encodeURIComponent(product.sku)}`),
    lastModified: CATALOGUE_LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [
    homeEntry,
    insightsHubEntry,
    ...insightArticleEntries,
    ...categoryEntries,
    ...standardEntries,
    ...productEntries,
  ];
}
