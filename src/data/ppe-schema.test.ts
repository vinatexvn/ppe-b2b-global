import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { COUNTRY_CODES, isCountryCode } from "./countries";
import { CATALOGUE, checkSku, findSku, type PpeSku } from "./ppe-schema";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const PRODUCTS_IMG_DIR = path.join(PUBLIC_DIR, "images/products");

describe("catalogue", () => {
  it("covers all 6 separated WORKX product categories across the 140-SKU uniform 1000x1000 WebP catalogue with MOQ 300 pcs and zero prices", () => {
    expect(CATALOGUE.length).toBe(140);
    expect([...new Set(CATALOGUE.map((p) => p.category))].sort()).toEqual(
      [
        "hand_protection",
        "head_protection",
        "protective_clothing",
        "rainwear",
        "safety_footwear",
        "safety_vests",
      ].sort(),
    );
    expect(CATALOGUE.filter((p) => p.category === "protective_clothing").length).toBe(46);
    expect(CATALOGUE.filter((p) => p.category === "rainwear").length).toBe(7);
    expect(CATALOGUE.filter((p) => p.category === "safety_vests").length).toBe(26);
    expect(CATALOGUE.filter((p) => p.category === "hand_protection").length).toBe(17);
    expect(CATALOGUE.filter((p) => p.category === "safety_footwear").length).toBe(36);
    expect(CATALOGUE.filter((p) => p.category === "head_protection").length).toBe(8);
    for (const p of CATALOGUE) {
      expect(p.moq).toBe(300);
      expect(p.uom).toBe("pcs");
      expect(p.priceVisibility).toBe("on_request");
      expect("priceTiers" in p).toBe(false);
    }
  });

  it.each(CATALOGUE.map((p) => [p.sku, p] as const))("%s is internally consistent", (_, p) => {
    expect(checkSku(p)).toEqual([]);
  });

  it("uses unique SKU codes, price-free PDF datasheets with MOQ 300 pcs, and 1-to-1 WebP images", () => {
    expect(new Set(CATALOGUE.map((p) => p.sku)).size).toBe(CATALOGUE.length);
    const referencedImages = new Set<string>();

    for (const p of CATALOGUE) {
      expect(p.datasheetUrl).toBe(`/datasheets/${p.sku}.pdf`);
      const pdfFullPath = path.join(PUBLIC_DIR, p.datasheetUrl);
      expect(existsSync(pdfFullPath)).toBe(true);
      const pdfRaw = readFileSync(pdfFullPath, "latin1");
      expect(pdfRaw).toContain("MOQ: 300 PCS");
      expect(pdfRaw).toContain("300 pcs");
      expect(pdfRaw).not.toContain("$");

      for (const img of p.images) {
        expect(img.url.endsWith(".webp")).toBe(true);
        expect(img.width).toBe(1000);
        expect(img.height).toBe(1000);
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

  it("findSku resolves known codes only and contains no confidential leaks", () => {
    expect(findSku("WX-SB-S3-01")?.name).toContain("Safety Boot");
    for (const p of CATALOGUE) {
      expect(p.name.startsWith("VTGS ")).toBe(true);
      expect(p.description).not.toMatch(/yaxing|rundong|somo|\$/i);
    }
    expect(findSku("wx-sb-s3-01")).toBeUndefined();
  });

  it("checkSku reports broken MOQ or pack records", () => {
    const base = findSku("WX-CV-FR-01") as PpeSku;
    const broken: PpeSku = {
      ...base,
      moq: 250,
      orderIncrement: 100,
    };
    const issues = checkSku(broken);
    expect(issues).toContain("WX-CV-FR-01: moq must be 300 pcs");
    expect(issues).toContain("WX-CV-FR-01: moq must be a multiple of orderIncrement");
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
