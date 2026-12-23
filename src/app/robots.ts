import { canonicalUrl } from "@/components/seo";
import { isRequestIndexingBlocked } from "@/components/seo-server";
import type { MetadataRoute } from "next";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const blocked = await isRequestIndexingBlocked();
  const sitemapUrl = canonicalUrl("/sitemap.xml");

  if (blocked) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
      sitemap: sitemapUrl,
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: sitemapUrl,
    host: canonicalUrl("/"),
  };
}
