import { buildRobotsPolicy } from "@/app/robots";
import sitemap, { buildClusteredSitemap } from "@/app/sitemap";
import { B2B_DIVISION_PAGES, INDUSTRY_GEO_PAGES } from "@/data/geo-solutions";
import { CATALOGUE } from "@/data/ppe-schema";
import { describe, expect, it } from "vitest";
import { EDITORIAL_ARTICLES } from "./brand-content";
import {
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
  buildOrganizationJsonLd,
  buildProductJsonLd,
  buildTechArticleJsonLd,
  buildVerifiedNapOrganizationJsonLd,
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
  PUBLIC_SEARCH_AND_AI_CRAWLERS,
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

describe("normalizeHost, shouldBlockIndexing & buildRobotsPolicy", () => {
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

  it("blocks indexing on .vercel.app, staging subdomains, localhost, and /draft or /preview paths", () => {
    expect(
      shouldBlockIndexing({ vercelEnv: "production", host: "ppe-b2b-global.vercel.app" }),
    ).toBe(true);
    expect(
      shouldBlockIndexing({ vercelEnv: "production", host: "ppe-b2b-global.vercel.app:443" }),
    ).toBe(true);
    expect(
      shouldBlockIndexing({ vercelEnv: "production", host: "staging.vinatexvn.com" }),
    ).toBe(true);
    expect(
      shouldBlockIndexing({ vercelEnv: "production", host: "localhost:3000" }),
    ).toBe(true);
    expect(
      shouldBlockIndexing({
        vercelEnv: "production",
        host: "vinatexvn.com",
        pathname: "/draft/co-khi-va-han",
      }),
    ).toBe(true);
    expect(
      shouldBlockIndexing({
        vercelEnv: "production",
        host: "vinatexvn.com",
        pathname: "/preview/industries",
      }),
    ).toBe(true);
  });

  it("allows indexing ONLY when VERCEL_ENV === 'production' on official vinatexvn.com / www.vinatexvn.com", () => {
    expect(shouldBlockIndexing({ vercelEnv: "production", host: "vinatexvn.com" })).toBe(false);
    expect(shouldBlockIndexing({ vercelEnv: "production", host: "www.vinatexvn.com" })).toBe(false);
    expect(buildRobotsMetadata({ vercelEnv: "production", host: "vinatexvn.com" })).toEqual({
      index: true,
      follow: true,
    });
  });

  it("explicitly allows search & AI bots on production robots.txt while blocking all bots on preview hosts", () => {
    const prodRobots = buildRobotsPolicy(false);
    const rules = Array.isArray(prodRobots.rules) ? prodRobots.rules : [prodRobots.rules];
    expect(rules.length).toBe(2);
    expect(rules[1]?.userAgent).toEqual([...PUBLIC_SEARCH_AND_AI_CRAWLERS]);
    expect(rules[1]?.allow).toBe("/");
    expect(rules[1]?.disallow).toContain("/api/");
    expect(rules[1]?.disallow).toContain("/draft/");
    expect(rules[1]?.disallow).toContain("/preview/");

    const previewRobots = buildRobotsPolicy(true);
    const previewRules = Array.isArray(previewRobots.rules)
      ? previewRobots.rules
      : [previewRobots.rules];
    expect(previewRules[0]?.disallow).toBe("/");
    expect(previewRules[1]?.disallow).toBe("/");
  });
});

describe("SEO static route registries & clustered sitemap", () => {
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

  it("clusters sitemap entries into Core & 3 Divisions, 8 Industry GEO Solutions, Categories/Standards/Insights, and 140 SKUs", () => {
    const groups = buildClusteredSitemap();
    expect(groups.coreAndDivisions).toHaveLength(1 + 1 + B2B_DIVISION_PAGES.length);
    expect(groups.industrySolutions).toHaveLength(1 + INDUSTRY_GEO_PAGES.length);
    expect(groups.categoriesStandardsAndInsights).toHaveLength(
      CATEGORY_SEO_PAGES.length + STANDARD_SEO_PAGES.length + 1 + EDITORIAL_ARTICLES.length,
    );
    expect(groups.products).toHaveLength(CATALOGUE.length);

    const entries = sitemap();
    const urls = entries.map((e) => e.url);

    expect(urls).toContain("https://vinatexvn.com");
    expect(urls).toContain("https://vinatexvn.com/divisions");
    for (const div of B2B_DIVISION_PAGES) {
      expect(urls).toContain(`https://vinatexvn.com/divisions/${div.slug}`);
    }
    expect(urls).toContain("https://vinatexvn.com/industries");
    for (const ind of INDUSTRY_GEO_PAGES) {
      expect(urls).toContain(`https://vinatexvn.com/industries/${ind.slug}`);
    }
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
  });
});

describe("JSON-LD structured data builders (Product, FAQPage, Organization, BreadcrumbList)", () => {
  it("builds FAQPage JSON-LD matching 100% character-for-character with visible GEO FAQ entries", () => {
    for (const page of INDUSTRY_GEO_PAGES) {
      const faqLd = buildFaqPageJsonLd(page.geoFaqs, `/industries/${page.slug}`);
      expect(faqLd["@type"]).toBe("FAQPage");
      expect(faqLd.url).toBe(`https://vinatexvn.com/industries/${page.slug}`);
      expect(faqLd.mainEntity).toHaveLength(4);
      page.geoFaqs.forEach((faq, idx) => {
        expect(faqLd.mainEntity[idx]?.name).toBe(faq.question);
        expect(faqLd.mainEntity[idx]?.acceptedAnswer.text).toBe(faq.answer);
      });
    }

    const napOrg = buildVerifiedNapOrganizationJsonLd();
    expect(napOrg["@type"]).toBe("Organization");
    expect(napOrg.name).toBe("CÔNG TY TNHH VINATEX VN");
    expect(napOrg.taxID).toBe("0318920721");
  });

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
    expect(crumbs.itemListElement).toHaveLength(3);

    const productLd = buildProductJsonLd(CATALOGUE[0]!);
    expect(productLd.url).toBe("https://vinatexvn.com/products/WX-SB-S3-01");
    expect(productLd.brand.name).toBe("WORKX® by VINATEX VN (VTGS)");
    expect("offers" in productLd).toBe(false);
    expect(JSON.stringify(productLd)).not.toMatch(/priceCurrency|lowPrice|highPrice/);
  });
});
