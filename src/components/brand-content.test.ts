import { existsSync } from "node:fs";
import path from "node:path";
import { CATALOGUE, findSku } from "@/data/ppe-schema";
import { describe, expect, it } from "vitest";
import {
  B2B_EXPORT_STEPS,
  FOOTWEAR_ANATOMY_LAYERS,
  FOOTWEAR_SUB_FILTERS,
  FUNCTIONAL_FABRICS_MATRIX,
  getSkuTechnicalBadge,
  INDUSTRY_SOLUTIONS,
  VTGS_FACTORY_PILLARS,
  WORKWEAR_SUB_FILTERS,
} from "./brand-content";
import { UI_COPY } from "./format";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

describe("VTGS × WORKX brand content & Strauss/MASCOT sub-filters", () => {
  it("verifies all co-branded VTGS and WORKX logo & showcase WebP assets exist on disk", () => {
    const assets = [
      UI_COPY.brandLogoUrl,
      UI_COPY.workxLogoUrl,
      UI_COPY.workxLogoDarkUrl,
      "/images/showcase/vtgs-workx-ppe-display-wall.webp",
      "/images/showcase/vtgs-workx-exhibition-booth.webp",
      "/images/showcase/vtgs-workx-fr-offshore-showcase.webp",
    ];
    for (const rel of assets) {
      expect(existsSync(path.join(PUBLIC_DIR, rel))).toBe(true);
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
    expect(workwearSkus.length).toBe(105);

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

  it("assigns technical badges to every SKU and validates all 6 industry sector references", () => {
    for (const p of CATALOGUE) {
      const badge = getSkuTechnicalBadge(p);
      expect(badge.label.length).toBeGreaterThan(3);
    }

    expect(INDUSTRY_SOLUTIONS).toHaveLength(6);
    for (const sector of INDUSTRY_SOLUTIONS) {
      expect(findSku(sector.featuredSku)).toBeDefined();
      expect(existsSync(path.join(PUBLIC_DIR, sector.image))).toBe(true);
    }
  });

  it("contains zero confidential raw supplier names across all brand & fabric content", () => {
    const dump = JSON.stringify({
      UI_COPY,
      INDUSTRY_SOLUTIONS,
      FOOTWEAR_ANATOMY_LAYERS,
      FUNCTIONAL_FABRICS_MATRIX,
      VTGS_FACTORY_PILLARS,
      B2B_EXPORT_STEPS,
    });
    expect(dump).not.toMatch(/yaxing|rundong|somo/i);
  });
});
