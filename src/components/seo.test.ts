import sitemap from "@/app/sitemap";
import { CATALOGUE } from "@/data/ppe-schema";
import { describe, expect, it } from "vitest";
import { EDITORIAL_ARTICLES } from "./brand-content";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  buildProductJsonLd,
  buildTechArticleJsonLd,
} from "./product-json-ld";
import {
  buildRobotsMetadata,
  CANONICAL_ORIGIN,
  canonicalUrl,
  CATEGORY_SEO_PAGES,
  computeProcurementOverview,
  findCategorySeoBySlug,
  findStandardSeoBySlug,
  getProductsForCategory,
  getProductsForStandard,
  normalizeHost,
  shouldBlockIndexing,
  STANDARD_SEO_PAGES,
} from "./seo";

describe("canonicalUrl & CANONICAL_ORIGIN", () => {
  it("uses https://vinatexvn.com and normalizes leading/trailing slashes", () => {
    expect(CANONICAL_ORIGIN).toBe("https://vinatexvn.com");
    expect(canonicalUrl("")).toBe("https://vinatexvn.com");
    expect(canonicalUrl("/")).toBe("https://vinatexvn.com");
    expect(canonicalUrl("/categories/safety-footwear/")).toBe(
      "https://vinatexvn.com/categories/safety-footwear",
    );
    expect(canonicalUrl("standards/en-iso-20345")).toBe(
      "https://vinatexvn.com/standards/en-iso-20345",
    );
  });
});

describe("normalizeHost & shouldBlockIndexing", () => {
  it("normalizes forwarded host headers with ports and trailing dots", () => {
    expect(normalizeHost("ppe-demo.vercel.app:443")).toBe("ppe-demo.vercel.app");
    expect(normalizeHost("Preview-Branch.Vercel.App., internal.proxy")).toBe(
      "preview-branch.vercel.app",
    );
    expect(normalizeHost("vinatexvn.com:80")).toBe("vinatexvn.com");
    expect(normalizeHost(null)).toBe("");
  });

  it("blocks indexing whenever VERCEL_ENV is not 'production'", () => {
    expect(shouldBlockIndexing({ vercelEnv: undefined, host: "vinatexvn.com" })).toBe(true);
    expect(shouldBlockIndexing({ vercelEnv: "development", host: "vinatexvn.com" })).toBe(true);
    expect(shouldBlockIndexing({ vercelEnv: "preview", host: "vinatexvn.com" })).toBe(true);
    expect(buildRobotsMetadata({ vercelEnv: "preview", host: "vinatexvn.com" })).toEqual({
      index: false,
      follow: false,
    });
  });

  it("blocks indexing when request host ends with .vercel.app even if VERCEL_ENV === 'production'", () => {
    expect(
      shouldBlockIndexing({ vercelEnv: "production", host: "ppe-b2b-global.vercel.app" }),
    ).toBe(true);
    expect(
      shouldBlockIndexing({ vercelEnv: "production", host: "ppe-b2b-global.vercel.app:443" }),
    ).toBe(true);
    expect(
      buildRobotsMetadata({ vercelEnv: "production", host: "ppe-b2b-global.vercel.app" }),
    ).toEqual({
      index: false,
      follow: false,
    });
  });

  it("allows indexing only when VERCEL_ENV === 'production' on a non-.vercel.app production host", () => {
    expect(shouldBlockIndexing({ vercelEnv: "production", host: "vinatexvn.com" })).toBe(false);
    expect(shouldBlockIndexing({ vercelEnv: "production", host: "www.vinatexvn.com" })).toBe(false);
    expect(buildRobotsMetadata({ vercelEnv: "production", host: "vinatexvn.com" })).toEqual({
      index: true,
      follow: true,
    });
  });
});

describe("SEO static route registries & dynamic sitemap", () => {
  it("resolves all 6 separated category slugs with non-empty SKU lists and unique titles/descriptions", () => {
    const expectedSlugs = [
      "protective-clothing",
      "rainwear",
      "safety-vests",
      "hand-protection",
      "safety-footwear",
      "head-protection",
    ];
    expect(CATEGORY_SEO_PAGES.map((c) => c.slug)).toEqual(expectedSlugs);

    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const slug of expectedSlugs) {
      const entry = findCategorySeoBySlug(slug);
      expect(entry).toBeDefined();
      const products = getProductsForCategory(entry!.category);
      expect(products.length).toBeGreaterThan(0);
      titles.add(entry!.title);
      descriptions.add(entry!.metaDescription);
    }
    expect(titles.size).toBe(expectedSlugs.length);
    expect(descriptions.size).toBe(expectedSlugs.length);
  });

  it("resolves all 8 compliance standard slugs with non-empty SKU lists and unique titles/descriptions", () => {
    const expectedSlugs = [
      "en-iso-20345",
      "en-388",
      "en-iso-11612",
      "en-iso-20471",
      "en-343-weather",
      "en-397",
      "ansi-isea",
      "nfpa-astm",
    ];
    expect(STANDARD_SEO_PAGES.map((s) => s.slug)).toEqual(expectedSlugs);

    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const slug of expectedSlugs) {
      const entry = findStandardSeoBySlug(slug);
      expect(entry).toBeDefined();
      const products = getProductsForStandard(entry!.filterId);
      expect(products.length).toBeGreaterThan(0);
      const overview = computeProcurementOverview(products);
      expect(overview.skuCount).toBe(products.length);
      expect(overview.moqSummary).toBe("MOQ: 300pcs");
      expect(overview.quotationSummary).toBe("B2B Quote on Request");
      titles.add(entry!.title);
      descriptions.add(entry!.metaDescription);
    }
    expect(titles.size).toBe(expectedSlugs.length);
    expect(descriptions.size).toBe(expectedSlugs.length);
  });

  it("generates sitemap entries for homepage, /insights hub, 6 B2B articles, 4 categories, 6 standards, and every SKU", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);

    expect(urls).toContain("https://vinatexvn.com");
    expect(urls).toContain("https://vinatexvn.com/insights");
    for (const article of EDITORIAL_ARTICLES) {
      expect(urls).toContain(`https://vinatexvn.com/insights/${article.id}`);
    }
    for (const cat of CATEGORY_SEO_PAGES) {
      expect(urls).toContain(`https://vinatexvn.com/categories/${cat.slug}`);
    }
    for (const std of STANDARD_SEO_PAGES) {
      expect(urls).toContain(`https://vinatexvn.com/standards/${std.slug}`);
    }
    for (const sku of CATALOGUE) {
      expect(urls).toContain(`https://vinatexvn.com/products/${sku.sku}`);
    }
    expect(urls.length).toBe(
      1 +
        1 +
        EDITORIAL_ARTICLES.length +
        CATEGORY_SEO_PAGES.length +
        STANDARD_SEO_PAGES.length +
        CATALOGUE.length,
    );
  });
});

describe("JSON-LD structured data builders", () => {
  it("builds TechArticle JSON-LD with all 4 studio gallery images and zero confidential terms or prices", () => {
    for (const article of EDITORIAL_ARTICLES) {
      const ld = buildTechArticleJsonLd(article);
      expect(ld["@type"]).toBe("TechArticle");
      expect(ld.mainEntityOfPage["@id"]).toBe(`https://vinatexvn.com/insights/${article.id}`);
      expect(ld.image).toHaveLength(4);
      expect(ld.author.name).toBe("VINATEX VN CO., LTD. (VTGS)");
      const dump = JSON.stringify(ld);
      expect(dump).not.toMatch(/yaxing|rundong|somo/i);
      expect(dump).not.toMatch(/\$|USD|EXW/i);
    }
  });
  it("builds factual Organization and BreadcrumbList schemas without fabricated reviews or cert numbers", () => {
    const org = buildOrganizationJsonLd(CATALOGUE);
    expect(org["@type"]).toBe("Organization");
    expect(org.url).toBe("https://vinatexvn.com");
    expect(org.makesOffer).toHaveLength(CATALOGUE.length);
    expect("review" in org).toBe(false);
    expect("aggregateRating" in org).toBe(false);

    const crumbs = buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Safety Footwear", path: "/categories/safety-footwear" },
      { name: "WX-SB-S3-01", path: "/products/WX-SB-S3-01" },
    ]);
    expect(crumbs["@type"]).toBe("BreadcrumbList");
    expect(crumbs.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Home", item: "https://vinatexvn.com" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Safety Footwear",
        item: "https://vinatexvn.com/categories/safety-footwear",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "WX-SB-S3-01",
        item: "https://vinatexvn.com/products/WX-SB-S3-01",
      },
    ]);

    const productLd = buildProductJsonLd(CATALOGUE[0]!);
    expect(productLd.url).toBe("https://vinatexvn.com/products/WX-SB-S3-01");
    expect(productLd.brand.name).toBe("WORKX® by VINATEX VN (VTGS)");
    expect(productLd.manufacturer.name).toBe("VINATEX VN CO., LTD. (VTGS)");
    expect(productLd.image[0]).toMatch(/^https:\/\/vinatexvn\.com\/images\/products\/wx-sb-s3-01-/);
    expect(org.alternateName).toContain("VTGS");
    expect(org.alternateName).toContain("WORKX®");
    expect(JSON.stringify(org)).not.toMatch(/yaxing|rundong|somo/i);
    expect(JSON.stringify(productLd)).not.toMatch(/yaxing|rundong|somo/i);
    expect("offers" in productLd).toBe(false);
    expect(JSON.stringify(productLd)).not.toMatch(/priceCurrency|lowPrice|highPrice/);
    expect("review" in productLd).toBe(false);
    expect("aggregateRating" in productLd).toBe(false);
  });
});
