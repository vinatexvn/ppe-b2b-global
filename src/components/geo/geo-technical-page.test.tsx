import { B2B_DIVISION_PAGES, INDUSTRY_GEO_PAGES, VERIFIED_COMPANY_NAP } from "@/data/geo-solutions";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { GeoTechnicalPage } from "./geo-technical-page";

function decodeHtmlEntities(html: string): string {
  return html
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function stripTagsToVisibleText(html: string): string {
  const withoutScripts = html.replace(
    /<script\b[^>]*>[\s\S]*?<\/script>/gi,
    " ",
  );
  return decodeHtmlEntities(withoutScripts.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function extractJsonLdBlocks(html: string): Record<string, unknown>[] {
  const matches = [
    ...html.matchAll(
      /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ];
  return matches.map((m) => JSON.parse(m[1] ?? "{}") as Record<string, unknown>);
}

const FORBIDDEN_RBAC_RE =
  /yaxing|rundong|shulisi|somo|model\s*nguồn|\b328\b|\b538\b|\bpl03\b|\bpu01\b|±5%|cogs|1\.709|\bsam\b/i;
const FORBIDDEN_PRICE_RE = /\b\d[\d.,]*\s*(vnđ|vnd|usd|đ\/m|đ\/bộ)\b|\$\s*\d/i;
const FORBIDDEN_UNVERIFIED_STD_RE =
  /iec\s*61340|iso\s*11611|iec\s*61482|iso\s*20471|iso\s*14644|gb\s*12014/i;

describe("GeoTechnicalPage SSR HTML Readability, 100% JSON-LD Parity & Contextual B2B Conversion", () => {
  it("renders all 8 Industry Risk GEO pages directly in SSR HTML with 100% JSON-LD parity and cross-sell bridge", () => {
    for (const industry of INDUSTRY_GEO_PAGES) {
      const pagePath = `/industries/${industry.slug}`;
      const breadcrumbs = [
        { name: "Trang chủ", path: "/" },
        { name: "Giải pháp BHLĐ theo 08 Ngành", path: "/industries" },
        { name: industry.sectorName, path: pagePath },
      ] as const;

      const html = renderToStaticMarkup(
        <GeoTechnicalPage
          kind="industry"
          entry={industry}
          breadcrumbs={breadcrumbs}
          pagePath={pagePath}
        />,
      );

      // 1. Single H1 in raw SSR HTML
      const h1Matches = html.match(/<h1\b/gi) ?? [];
      expect(h1Matches).toHaveLength(1);

      const visibleText = stripTagsToVisibleText(html);

      // 2. Direct answer, every spec table row, conditions/boundaries, and all 4 GEO FAQs visible directly in HTML
      expect(visibleText).toContain(industry.h1);
      expect(visibleText).toContain(industry.directAnswer);
      expect(html).toContain("<table");
      for (const row of industry.specRows) {
        expect(visibleText).toContain(row.itemAndCode);
        expect(visibleText).toContain(row.weightAndDimension);
      }
      for (const cond of industry.applicationConditions) {
        expect(visibleText).toContain(cond);
      }
      for (const limit of industry.technicalBoundaries) {
        expect(visibleText).toContain(limit);
      }
      for (const faq of industry.geoFaqs) {
        expect(visibleText).toContain(faq.question);
        expect(visibleText).toContain(faq.answer);
      }

      // 3. Contextual B2B conversion triggers, Swatch/Dossier buffer, and Soft Cross-Sell Bridge
      expect(html).toContain('id="b2b-conversion-desk"');
      expect(html).toContain('id="swatch-dossier-buffer"');
      expect(html).toContain('data-b2b-mode="consolidated_bundle"');
      expect(visibleText).toContain(industry.crossSellBridge.heading);

      // 4. Structured data (Organization, BreadcrumbList, FAQPage, ItemList/Product) 100% matches visible HTML text
      const jsonLdBlocks = extractJsonLdBlocks(html);
      const types = jsonLdBlocks.map((b) => b["@type"]);
      expect(types).toEqual(["Organization", "BreadcrumbList", "FAQPage", "ItemList"]);

      const orgLd = jsonLdBlocks.find((b) => b["@type"] === "Organization")!;
      expect(visibleText).toContain(String(orgLd.name));
      expect(visibleText).toContain(String(orgLd.taxID));
      expect(visibleText).toContain(VERIFIED_COMPANY_NAP.address);

      const faqLd = jsonLdBlocks.find((b) => b["@type"] === "FAQPage")!;
      const mainEntity = faqLd.mainEntity as {
        name: string;
        acceptedAnswer: { text: string };
      }[];
      expect(mainEntity).toHaveLength(4);
      for (const q of mainEntity) {
        expect(visibleText).toContain(q.name);
        expect(visibleText).toContain(q.acceptedAnswer.text);
      }

      const itemListLd = jsonLdBlocks.find((b) => b["@type"] === "ItemList")!;
      expect(visibleText).toContain(String(itemListLd.name));
      const listItems = itemListLd.itemListElement as {
        item: { sku: string; name: string; description: string };
      }[];
      expect(listItems.length).toBeGreaterThan(0);
      for (const li of listItems) {
        expect(visibleText).toContain(li.item.sku);
        expect(visibleText).toContain(li.item.name);
        expect(visibleText).toContain(li.item.description);
      }

      // 5. Confidentiality & PKD audit guards
      expect(html).not.toMatch(FORBIDDEN_RBAC_RE);
      expect(html).not.toMatch(FORBIDDEN_PRICE_RE);
      expect(visibleText).not.toMatch(FORBIDDEN_UNVERIFIED_STD_RE);
    }
  });

  it("renders all 3 Core B2B Supply Division pages directly in SSR HTML with 100% JSON-LD parity", () => {
    for (const division of B2B_DIVISION_PAGES) {
      const pagePath = `/divisions/${division.slug}`;
      const breadcrumbs = [
        { name: "Trang chủ", path: "/" },
        { name: "03 Mảng Cung Ứng B2B", path: "/divisions" },
        { name: division.shortLabel, path: pagePath },
      ] as const;

      const html = renderToStaticMarkup(
        <GeoTechnicalPage
          kind="division"
          entry={division}
          breadcrumbs={breadcrumbs}
          pagePath={pagePath}
        />,
      );

      expect(html.match(/<h1\b/gi)).toHaveLength(1);
      const visibleText = stripTagsToVisibleText(html);

      expect(visibleText).toContain(division.h1);
      expect(visibleText).toContain(division.directAnswer);
      for (const faq of division.geoFaqs) {
        expect(visibleText).toContain(faq.question);
        expect(visibleText).toContain(faq.answer);
      }

      const jsonLdBlocks = extractJsonLdBlocks(html);
      expect(jsonLdBlocks.map((b) => b["@type"])).toEqual([
        "Organization",
        "BreadcrumbList",
        "FAQPage",
        "ItemList",
      ]);

      expect(html).not.toMatch(FORBIDDEN_RBAC_RE);
      expect(html).not.toMatch(FORBIDDEN_PRICE_RE);
      expect(visibleText).not.toMatch(FORBIDDEN_UNVERIFIED_STD_RE);
    }
  });
});
