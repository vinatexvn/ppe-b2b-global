import { describe, expect, it } from "vitest";
import {
  B2B_DIVISION_PAGES,
  findDivisionGeoBySlug,
  findIndustryGeoBySlug,
  GEO_QUESTION_GROUP_LABELS,
  INDUSTRY_GEO_PAGES,
  VERIFIED_COMPANY_NAP,
  type GeoQuestionGroup,
} from "./geo-solutions";
import { findSku } from "./ppe-schema";

const REQUIRED_GROUPS: readonly GeoQuestionGroup[] = [
  "environment_selection",
  "comparison_tradeoffs",
  "b2b_procurement_terms",
  "qa_and_documentation",
];

// Confidentiality & PKD 25/12/2026 verification guards:
// - Zero raw supplier names or internal cost/margin terms
// - Zero public price figures on GEO technical pages
// - Zero unverified standards removed in PKD Section 7.2
const FORBIDDEN_RBAC_PATTERN =
  /yaxing|rundong|shulisi|somo|model\s*nguồn|\b328\b|\b538\b|\bpl03\b|\bpu01\b|±5%|cogs|1\.709|\bsam\b/i;
const FORBIDDEN_PRICE_PATTERN = /\b\d[\d.,]*\s*(vnđ|vnd|usd|đ\/m|đ\/bộ)\b|\$\s*\d/i;
const FORBIDDEN_UNVERIFIED_STD_PATTERN =
  /iec\s*61340|iso\s*11611|iec\s*61482|iso\s*20471|iso\s*14644|gb\s*12014/i;

describe("Verified GEO Solutions Registry (3 Divisions & 8 Industries)", () => {
  it("defines consistent company NAP credentials matching District 12 HCMC records", () => {
    expect(VERIFIED_COMPANY_NAP.legalName).toBe("CÔNG TY TNHH VINATEX VN");
    expect(VERIFIED_COMPANY_NAP.taxId).toBe("0318920721");
    expect(VERIFIED_COMPANY_NAP.address).toContain("1622/1A3 Đỗ Mười");
    expect(VERIFIED_COMPANY_NAP.canonicalDomain).toBe("https://vinatexvn.com");
  });

  it("validates all 3 core B2B divisions with direct answers, unit-explicit spec tables, boundaries, and 4 GEO FAQ groups", () => {
    expect(B2B_DIVISION_PAGES).toHaveLength(3);
    const slugs = B2B_DIVISION_PAGES.map((d) => d.slug);
    expect(slugs).toEqual([
      "protective-fabrics",
      "garment-manufacturing",
      "safety-equipment",
    ]);

    for (const div of B2B_DIVISION_PAGES) {
      expect(findDivisionGeoBySlug(div.slug)).toBe(div);
      expect(div.directAnswer.length).toBeGreaterThan(120);
      expect(div.specRows.length).toBeGreaterThanOrEqual(3);
      expect(div.applicationConditions.length).toBeGreaterThanOrEqual(2);
      expect(div.technicalBoundaries.length).toBeGreaterThanOrEqual(2);
      expect(div.geoFaqs.map((f) => f.group)).toEqual(REQUIRED_GROUPS);

      for (const sku of div.relatedSkus) {
        expect(findSku(sku), `Invalid SKU ${sku} in division ${div.slug}`).toBeDefined();
      }

      const serialized = JSON.stringify(div);
      expect(serialized).not.toMatch(FORBIDDEN_RBAC_PATTERN);
      expect(serialized).not.toMatch(FORBIDDEN_PRICE_PATTERN);
      expect(serialized).not.toMatch(FORBIDDEN_UNVERIFIED_STD_PATTERN);
    }
  });

  it("validates all 8 industry GEO pages with unique slugs, 4 GEO FAQ groups each (32 total), cross-sell bridge, and swatch offer", () => {
    expect(INDUSTRY_GEO_PAGES).toHaveLength(8);
    const slugs = new Set(INDUSTRY_GEO_PAGES.map((p) => p.slug));
    const titles = new Set(INDUSTRY_GEO_PAGES.map((p) => p.title));
    const descriptions = new Set(INDUSTRY_GEO_PAGES.map((p) => p.metaDescription));
    expect(slugs.size).toBe(8);
    expect(titles.size).toBe(8);
    expect(descriptions.size).toBe(8);

    for (const page of INDUSTRY_GEO_PAGES) {
      expect(findIndustryGeoBySlug(page.slug)).toBe(page);
      expect(page.directAnswer.length).toBeGreaterThan(140);
      expect(page.specRows.length).toBeGreaterThanOrEqual(3);
      expect(page.applicationConditions.length).toBeGreaterThanOrEqual(1);
      expect(page.technicalBoundaries.length).toBeGreaterThanOrEqual(2);
      expect(page.geoFaqs.map((f) => f.group)).toEqual(REQUIRED_GROUPS);
      expect(page.crossSellBridge.heading.length).toBeGreaterThan(15);
      expect(page.recommendedSwatchCodes).toMatch(/TH-/);

      for (const faq of page.geoFaqs) {
        expect(faq.question.endsWith("?")).toBe(true);
        expect(faq.answer.length).toBeGreaterThan(100);
        expect(GEO_QUESTION_GROUP_LABELS[faq.group]).toBeDefined();
      }

      for (const sku of page.relatedSkus) {
        expect(findSku(sku), `Invalid SKU ${sku} in industry ${page.slug}`).toBeDefined();
      }

      const serialized = JSON.stringify(page);
      expect(serialized).not.toMatch(FORBIDDEN_RBAC_PATTERN);
      expect(serialized).not.toMatch(FORBIDDEN_PRICE_PATTERN);
      expect(serialized).not.toMatch(FORBIDDEN_UNVERIFIED_STD_PATTERN);
    }
  });
});
