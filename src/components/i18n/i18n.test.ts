import { CATALOGUE } from "@/data/ppe-schema";
import { describe, expect, it } from "vitest";
import { EDITORIAL_ARTICLES } from "../brand-content";
import { CATEGORY_SEO_PAGES, STANDARD_SEO_PAGES } from "../seo";
import {
  CATEGORY_META_BY_LOCALE,
  CATEGORY_SEO_BY_LOCALE,
  localizeColorLabel,
  localizeProductForLocale,
  STANDARD_SEO_BY_LOCALE,
} from "./catalog-translations";
import { localizeEditorialArticle } from "./editorial-translations";
import {
  DEFAULT_LOCALE,
  getLocalizedCountryOptions,
  isLocale,
  LOCALE_INFO,
  SUPPORTED_LOCALES,
} from "./locales";
import { UI_DICTIONARIES } from "./ui-dictionary";

function collectLeafStrings(node: unknown, out: string[] = []): string[] {
  if (typeof node === "string") {
    out.push(node);
  } else if (Array.isArray(node)) {
    for (const item of node) collectLeafStrings(item, out);
  } else if (node && typeof node === "object") {
    for (const val of Object.values(node)) collectLeafStrings(val, out);
  }
  return out;
}

describe("6-Language Storefront i18n System (vi, en, ja, fr, de, ko)", () => {
  it("registers all 6 requested languages with valid HTML/Intl/OG tags and English SSR default", () => {
    expect(SUPPORTED_LOCALES).toEqual(["vi", "en", "ja", "fr", "de", "ko"]);
    expect(DEFAULT_LOCALE).toBe("en");

    for (const code of SUPPORTED_LOCALES) {
      expect(isLocale(code)).toBe(true);
      const info = LOCALE_INFO[code];
      expect(info.code).toBe(code);
      expect(info.shortLabel).toBe(code.toUpperCase());
      expect(info.nativeName.length).toBeGreaterThan(1);
      expect(info.htmlLang).toBe(code);
    }

    expect(isLocale("es")).toBe(false);
    expect(isLocale("")).toBe(false);
    expect(isLocale(null)).toBe(false);
  });

  it("provides complete, non-empty UI dictionaries across all 6 languages", () => {
    const enLeaves = collectLeafStrings(UI_DICTIONARIES.en);
    expect(enLeaves.length).toBeGreaterThan(150);

    for (const loc of SUPPORTED_LOCALES) {
      const dict = UI_DICTIONARIES[loc];
      expect(dict).toBeDefined();
      const leaves = collectLeafStrings(dict);
      expect(leaves.length).toBe(enLeaves.length);
      for (const str of leaves) {
        expect(typeof str).toBe("string");
      }
      expect(dict.nav.workwear.length).toBeGreaterThan(1);
      expect(dict.nav.rainwear.length).toBeGreaterThan(1);
      expect(dict.nav.safetyGloves.length).toBeGreaterThan(1);
      expect(dict.nav.safetyShoes.length).toBeGreaterThan(1);
      expect(dict.rfq.drawerHeading.length).toBeGreaterThan(2);
      expect(dict.insights.hubHeading.length).toBeGreaterThan(5);
    }
  });

  it("localizes all 6 separated categories and all 8 compliance standards in all 6 languages", () => {
    for (const loc of SUPPORTED_LOCALES) {
      for (const cat of CATEGORY_SEO_PAGES) {
        const meta = CATEGORY_META_BY_LOCALE[loc][cat.category];
        expect(meta.label.length).toBeGreaterThan(2);
        expect(meta.shortLabel.length).toBeGreaterThan(1);
        expect(meta.constructionSpecs).toHaveLength(3);

        const seo = CATEGORY_SEO_BY_LOCALE[loc][cat.slug];
        expect(seo.eyebrow.length).toBeGreaterThan(5);
        expect(seo.h1.length).toBeGreaterThan(10);
        expect(seo.overviewLead.length).toBeGreaterThan(20);
      }

      for (const std of STANDARD_SEO_PAGES) {
        const seo = STANDARD_SEO_BY_LOCALE[loc][std.slug];
        expect(seo.eyebrow.length).toBeGreaterThan(5);
        expect(seo.breadcrumbLabel.length).toBeGreaterThan(3);
        expect(seo.h1.length).toBeGreaterThan(10);
        expect(seo.lead.length).toBeGreaterThan(20);
        expect(seo.technicalScope.length).toBeGreaterThan(20);
      }
    }
  });

  it("localizes all 140 SKUs, colour labels, and technical badges across all 6 languages", () => {
    expect(CATALOGUE).toHaveLength(140);

    for (const loc of SUPPORTED_LOCALES) {
      for (const sku of CATALOGUE) {
        const localized = localizeProductForLocale(sku, loc);
        expect(localized.name.length).toBeGreaterThan(4);
        expect(localized.description.length).toBeGreaterThan(20);
        expect(localized.primaryColorDisplay.length).toBeGreaterThan(1);
        expect(localized.colorsDisplay).toHaveLength(sku.colors.length);
        expect(localized.techBadgeLabel.length).toBeGreaterThan(3);
      }
      expect(localizeColorLabel("Dark Navy", loc).length).toBeGreaterThan(1);
    }
  });

  it("localizes all 6 factory & exhibition editorial articles across all 6 languages", () => {
    expect(EDITORIAL_ARTICLES).toHaveLength(6);

    for (const article of EDITORIAL_ARTICLES) {
      expect(localizeEditorialArticle(article, "en")).toBe(article);

      for (const loc of ["vi", "ja", "fr", "de", "ko"] as const) {
        const translated = localizeEditorialArticle(article, loc);
        expect(translated.id).toBe(article.id);
        expect(translated.title).not.toBe(article.title);
        expect(translated.excerpt).not.toBe(article.excerpt);
        expect(translated.gallery).toHaveLength(4);
        expect(translated.specMetrics).toHaveLength(4);
        expect(translated.sections.length).toBeGreaterThanOrEqual(3);
        expect(translated.highlights.length).toBeGreaterThanOrEqual(4);
      }
    }
  });

  it("generates localized ISO 3166-1 country lists for RFQ destination selector", () => {
    for (const loc of SUPPORTED_LOCALES) {
      const list = getLocalizedCountryOptions(loc);
      expect(list.length).toBeGreaterThan(200);
      expect(list.find((c) => c.code === "DE")?.priority).toBe(true);
      expect(list.find((c) => c.code === "JP")?.priority).toBe(true);
      expect(list.find((c) => c.code === "FR")?.priority).toBe(true);
      expect(list.find((c) => c.code === "KR")?.priority).toBe(true);
      expect(list.find((c) => c.code === "VN")?.priority).toBe(true);
    }
  });

  it("enforces zero prices ($ / USD / EXW) and zero confidential supplier names across all 6 languages", () => {
    const localizedArticlesAll = SUPPORTED_LOCALES.flatMap((loc) =>
      EDITORIAL_ARTICLES.map((a) => localizeEditorialArticle(a, loc)),
    );
    const localizedProductsSample = SUPPORTED_LOCALES.flatMap((loc) =>
      CATALOGUE.map((p) => localizeProductForLocale(p, loc)),
    );

    const dump = JSON.stringify({
      UI_DICTIONARIES,
      CATEGORY_META_BY_LOCALE,
      CATEGORY_SEO_BY_LOCALE,
      STANDARD_SEO_BY_LOCALE,
      localizedArticlesAll,
      localizedProductsSample,
    });

    expect(dump).not.toMatch(/yaxing|rundong|somo/i);
    expect(dump).not.toMatch(/\$|\bUSD\b|\bEXW\b/);
  });
});
