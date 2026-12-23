import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { COUNTRY_CODES, isCountryCode } from "./countries";
import { CATALOGUE, checkSku, findSku, type PpeSku } from "./ppe-schema";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const PRODUCTS_IMG_DIR = path.join(PUBLIC_DIR, "images/products");

describe("catalogue", () => {
  it("covers all 4 PPE export categories across the expanded 149-SKU WebP catalogue", () => {
    expect(CATALOGUE.length).toBeGreaterThanOrEqual(145);
    expect([...new Set(CATALOGUE.map((p) => p.category))].sort()).toEqual(
      ["head_protection", "hand_protection", "protective_clothing", "safety_footwear"].sort(),
    );
  });

  it.each(CATALOGUE.map((p) => [p.sku, p] as const))("%s is internally consistent", (_, p) => {
    expect(checkSku(p)).toEqual([]);
  });

  it("uses unique SKU codes, local PDF datasheets, and 1-to-1 WebP product image files (<= 1200px wide)", () => {
    expect(new Set(CATALOGUE.map((p) => p.sku)).size).toBe(CATALOGUE.length);
    const referencedImages = new Set<string>();

    for (const p of CATALOGUE) {
      expect(p.datasheetUrl).toBe(`/datasheets/${p.sku}.pdf`);
      expect(existsSync(path.join(PUBLIC_DIR, p.datasheetUrl))).toBe(true);
      for (const img of p.images) {
        expect(img.url.endsWith(".webp")).toBe(true);
        expect(img.width).toBeLessThanOrEqual(1200);
        expect(img.height).toBeGreaterThan(0);
        expect(existsSync(path.join(PUBLIC_DIR, img.url))).toBe(true);
        expect(img.alt.trim().length).toBeGreaterThan(20);
        referencedImages.add(path.basename(img.url));
      }
    }

    const diskImages = readdirSync(PRODUCTS_IMG_DIR).sort();
    expect(diskImages.every((f) => f.endsWith(".webp"))).toBe(true);
    expect([...referencedImages].sort()).toEqual(diskImages);
  });

  it("every SKU cites an EN / EN ISO and an ANSI, ASTM or NFPA standard", () => {
    for (const p of CATALOGUE) {
      expect(p.standards.some((s) => s.body === "EN ISO" || s.body === "EN")).toBe(true);
      expect(p.standards.some((s) => s.body !== "EN ISO" && s.body !== "EN")).toBe(true);
    }
  });

  it("findSku resolves known codes only and uses VINATEX VN / VTGS branding without confidential leaks", () => {
    expect(findSku("WX-HH-E-01")?.name).toContain("Hard Hat");
    for (const p of CATALOGUE) {
      expect(p.name.startsWith("VTGS ")).toBe(true);
      expect(p.name).not.toMatch(/workx/i);
      expect(p.description).not.toMatch(/workx|yaxing|rundong|somo/i);
    }
    expect(findSku("wx-hh-e-01")).toBeUndefined();
  });

  it("checkSku reports broken records", () => {
    const base = findSku("WX-CV-FR-01") as PpeSku;
    const broken: PpeSku = {
      ...base,
      moq: 250,
      orderIncrement: 100,
      priceTiers: [
        { minQty: 300, unitPriceCents: 3000 },
        { minQty: 200, unitPriceCents: 3500 },
      ],
    };
    const issues = checkSku(broken);
    expect(issues).toContain("WX-CV-FR-01: moq must be a multiple of orderIncrement");
    expect(issues).toContain("WX-CV-FR-01: first tier must start at moq");
    expect(issues).toContain("WX-CV-FR-01: tiers must be ascending by minQty");
    expect(issues).toContain("WX-CV-FR-01: price must not rise with quantity");
  });
});

describe("countries", () => {
  it("holds the 249 ISO 3166-1 alpha-2 codes", () => {
    expect(COUNTRY_CODES.size).toBe(249);
    for (const c of COUNTRY_CODES) expect(c).toMatch(/^[A-Z]{2}$/);
  });
  it("accepts real codes only, upper case", () => {
    expect(isCountryCode("OM")).toBe(true);
    expect(isCountryCode("VN")).toBe(true);
    expect(isCountryCode("om")).toBe(false);
    expect(isCountryCode("UK")).toBe(false);
  });
});
