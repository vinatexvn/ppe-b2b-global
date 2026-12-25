import {
  canonicalUrl,
  DISALLOWED_CRAWL_PATHS,
  PUBLIC_SEARCH_AND_AI_CRAWLERS,
} from "@/components/seo";
import { isRequestIndexingBlocked } from "@/components/seo-server";
import type { MetadataRoute } from "next";

/**
 * Builds deterministic robots.txt rules:
 * - When `blocked === true` (any preview/staging/.vercel.app/non-official host):
 *   disallows `/` for all search and AI crawlers so draft builds are never cited.
 * - When `blocked === false` (official `vinatexvn.com` production domain):
 *   explicitly opens `/` to search engines and AI search/citation bots (OAI-SearchBot,
 *   ChatGPT-User, GPTBot, PerplexityBot, ClaudeBot, Google-Extended, Googlebot, Bingbot)
 *   while blocking `/api/`, `/draft/`, `/preview/`, and `/staging/`.
 */
export function buildRobotsPolicy(blocked: boolean): MetadataRoute.Robots {
  const sitemapUrl = canonicalUrl("/sitemap.xml");

  if (blocked) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
        {
          userAgent: [...PUBLIC_SEARCH_AND_AI_CRAWLERS],
          disallow: "/",
        },
      ],
      sitemap: sitemapUrl,
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [...DISALLOWED_CRAWL_PATHS],
      },
      {
        userAgent: [...PUBLIC_SEARCH_AND_AI_CRAWLERS],
        allow: "/",
        disallow: [...DISALLOWED_CRAWL_PATHS],
      },
    ],
    sitemap: sitemapUrl,
    host: canonicalUrl("/"),
  };
}

export default async function robots(): Promise<MetadataRoute.Robots> {
  const blocked = await isRequestIndexingBlocked();
  return buildRobotsPolicy(blocked);
}
