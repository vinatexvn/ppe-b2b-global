import { existsSync } from "node:fs";
import path from "node:path";
import { CATALOGUE, findSku } from "@/data/ppe-schema";
import { describe, expect, it } from "vitest";
import {
  B2B_EXPORT_STEPS,
  EDITORIAL_ARTICLES,
  FOOTWEAR_ANATOMY_LAYERS,
  FOOTWEAR_SUB_FILTERS,
  FUNCTIONAL_FABRICS_MATRIX,
  getSkuTechnicalBadge,
  HERO_MOTION_SLIDES,
  INDUSTRY_SOLUTIONS,
  VTGS_FACTORY_PILLARS,
  WORKWEAR_SUB_FILTERS,
} from "./brand-content";
import { UI_COPY } from "./format";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

describe("VTGS × WORKX brand content, Profile Catalog separation & Triển Lãm editorial articles", () => {
  it("verifies logos exist, 100% of product SKUs use WORKX Profile images, and Triển Lãm images are strictly editorial", () => {
    const brandAssets = [
      UI_COPY.brandLogoUrl,
      UI_COPY.workxLogoUrl,
      UI_COPY.workxLogoDarkUrl,
    ];
    for (const rel of brandAssets) {
      expect(existsSync(path.join(PUBLIC_DIR, rel))).toBe(true);
    }

    // Strict boundary: no product SKU may reference /images/editorial/ or exhibition filenames
    for (const sku of CATALOGUE) {
      for (const img of sku.images) {
        expect(img.url.startsWith("/images/products/")).toBe(true);
        expect(img.url).not.toMatch(/editorial|trien-lam|booth|rack|shelf/i);
      }
    }

    // Editorial content articles exclusively use /images/editorial/*.webp from Triển Lãm
    expect(EDITORIAL_ARTICLES).toHaveLength(4);
    for (const article of EDITORIAL_ARTICLES) {
      expect(article.image.startsWith("/images/editorial/")).toBe(true);
      expect(existsSync(path.join(PUBLIC_DIR, article.image))).toBe(true);
      expect(article.paragraphs.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("Strauss footwear sub-filters are non-empty and cover 100% of safety_footwear SKUs", () => {
    const footwearSkus = CATALOGUE.filter((p) => p.category === "safety_footwear");
    expect(footwearSkus.length).toBe(36);

    const covered = new Set<string>();
    for (const sub of FOOTWEAR_SUB_FILTERS) {
      const matched = footwearSkus.filter((p) => sub.matches(p));
      expect(matched.length).toBeGreaterThan(0);
      if (sub.id !== "ALL") {
        for (const m of matched) covered.add(m.sku);
      }
    }
    expect(covered.size).toBe(footwearSkus.length);
  });

  it("MASCOT workwear series sub-filters are non-empty and cover 100% of protective_clothing SKUs", () => {
    const workwearSkus = CATALOGUE.filter((p) => p.category === "protective_clothing");
    expect(workwearSkus.length).toBe(31);

    const covered = new Set<string>();
    for (const sub of WORKWEAR_SUB_FILTERS) {
      const matched = workwearSkus.filter((p) => sub.matches(p));
      expect(matched.length).toBeGreaterThan(0);
      if (sub.id !== "ALL") {
        for (const m of matched) covered.add(m.sku);
      }
    }
    expect(covered.size).toBe(workwearSkus.length);
  });

  it("validates MASCOT kinetic hero slides, footwear anatomy spotlights, and 6 industry sector references", () => {
    for (const p of CATALOGUE) {
      const badge = getSkuTechnicalBadge(p);
      expect(badge.label.length).toBeGreaterThan(3);
    }

    expect(HERO_MOTION_SLIDES).toHaveLength(4);
    for (const slide of HERO_MOTION_SLIDES) {
      expect(findSku(slide.primarySku)).toBeDefined();
      for (const sec of slide.secondarySkus) {
        expect(findSku(sec)).toBeDefined();
      }
    }

    for (const layer of FOOTWEAR_ANATOMY_LAYERS) {
      expect(findSku(layer.spotlightSku)).toBeDefined();
    }

    expect(INDUSTRY_SOLUTIONS).toHaveLength(6);
    for (const sector of INDUSTRY_SOLUTIONS) {
      expect(findSku(sector.featuredSku)).toBeDefined();
      expect(existsSync(path.join(PUBLIC_DIR, sector.image))).toBe(true);
    }
  });

  it("contains zero confidential raw supplier names across all brand, editorial & fabric content", () => {
    const dump = JSON.stringify({
      UI_COPY,
      HERO_MOTION_SLIDES,
      INDUSTRY_SOLUTIONS,
      FOOTWEAR_ANATOMY_LAYERS,
      FUNCTIONAL_FABRICS_MATRIX,
      VTGS_FACTORY_PILLARS,
      B2B_EXPORT_STEPS,
      EDITORIAL_ARTICLES,
    });
    expect(dump).not.toMatch(/yaxing|rundong|somo/i);
  });
});
