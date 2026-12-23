import {
  canonicalUrl,
  CATEGORY_SEO_PAGES,
  STANDARD_SEO_PAGES,
} from "@/components/seo";
import { CATALOGUE } from "@/data/ppe-schema";
import type { MetadataRoute } from "next";

const CATALOGUE_LAST_MODIFIED = new Date("2026-12-23T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const homeEntry: MetadataRoute.Sitemap[number] = {
    url: canonicalUrl("/"),
    lastModified: CATALOGUE_LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 1.0,
  };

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

  return [homeEntry, ...categoryEntries, ...standardEntries, ...productEntries];
}
