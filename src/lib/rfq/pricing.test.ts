import { describe, expect, it } from "vitest";
import { findSku, type PpeSku } from "@/data/ppe-schema";
import { nextTierAfter, priceOrder, tierFor, totalsBySku, validateLineQuantity, validateMoq } from "./pricing";

const boot = findSku("WX-SB-S3-01") as PpeSku; // MOQ 200, x10, tiers 200/500/1000/3000
const glove = findSku("WX-GL-CR-A6") as PpeSku; // MOQ 1200, x12
const codes = (r: { code: string }[]) => r.map((i) => i.code);

describe("tierFor / nextTierAfter", () => {
  it("picks the highest tier reached, inclusive at the boundary", () => {
    expect(tierFor(boot.priceTiers, 199)).toBeNull();
    expect(tierFor(boot.priceTiers, 200)?.unitPriceCents).toBe(2450);
    expect(tierFor(boot.priceTiers, 499)?.unitPriceCents).toBe(2450);
    expect(tierFor(boot.priceTiers, 500)?.unitPriceCents).toBe(2280);
    expect(tierFor(boot.priceTiers, 1000)?.unitPriceCents).toBe(2140);
    expect(tierFor(boot.priceTiers, 50_000)?.unitPriceCents).toBe(1990);
  });
  it("does not depend on tier order", () => {
    expect(tierFor([...boot.priceTiers].reverse(), 750)?.minQty).toBe(500);
  });
  it("finds the next cheaper tier or null at the top", () => {
    expect(nextTierAfter(boot.priceTiers, 200)?.minQty).toBe(500);
    expect(nextTierAfter(boot.priceTiers, 999)?.minQty).toBe(1000);
    expect(nextTierAfter(boot.priceTiers, 3000)).toBeNull();
  });
});

describe("validateLineQuantity / validateMoq", () => {
  it("accepts whole multiples of the pack size", () => {
    expect(validateLineQuantity(boot, 10)).toEqual([]);
    expect(validateLineQuantity(glove, 1200)).toEqual([]);
  });
  it("rejects fractions, zero, negatives, NaN and odd packs", () => {
    expect(codes(validateLineQuantity(boot, 10.5))).toEqual(["NOT_INTEGER"]);
    expect(codes(validateLineQuantity(boot, Number.NaN))).toEqual(["NOT_INTEGER"]);
    expect(codes(validateLineQuantity(boot, 0))).toEqual(["NOT_POSITIVE"]);
    expect(codes(validateLineQuantity(boot, -20))).toEqual(["NOT_POSITIVE"]);
    expect(codes(validateLineQuantity(boot, 205))).toEqual(["NOT_MULTIPLE_OF_INCREMENT"]);
    expect(codes(validateLineQuantity(glove, 1206))).toEqual(["NOT_MULTIPLE_OF_INCREMENT"]);
  });
  it("checks MOQ on the total, inclusive", () => {
    expect(validateMoq(boot, 200)).toEqual([]);
    expect(codes(validateMoq(boot, 190))).toEqual(["BELOW_MOQ"]);
  });
});

describe("totalsBySku", () => {
  it("adds lines of the same SKU and keeps first-seen order", () => {
    const t = totalsBySku([
      { sku: "B", quantity: 5 },
      { sku: "A", quantity: 2 },
      { sku: "B", quantity: 7 },
    ]);
    expect([...t]).toEqual([
      ["B", 12],
      ["A", 2],
    ]);
  });
});

describe("priceOrder", () => {
  it("prices every line at the tier of the SKU total", () => {
    const r = priceOrder(
      [
        { sku: "WX-SB-S3-01", quantity: 300, size: "42" },
        { sku: "WX-SB-S3-01", quantity: 200, size: "43" },
      ],
      findSku,
    );
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.skus).toEqual([
      { sku: "WX-SB-S3-01", totalQuantity: 500, unitPriceCents: 2280, tierMinQty: 500, nextTier: { minQty: 1000, unitPriceCents: 2140 } },
    ]);
    expect(r.lines.map((l) => l.lineTotalCents)).toEqual([2280 * 300, 2280 * 200]);
    expect(r.totalCents).toBe(2280 * 500);
  });

  it("lets several small lines reach MOQ together", () => {
    const lines = ["S", "M", "L"].map((size) => ({ sku: "WX-CV-FR-01", quantity: 100, size }));
    const r = priceOrder(lines, findSku);
    expect(r.ok && r.skus[0]?.unitPriceCents).toBe(3800);
  });

  it("totals several SKUs in integer cents", () => {
    const r = priceOrder(
      [
        { sku: "WX-HH-E-01", quantity: 1000 },
        { sku: "WX-GL-CR-A6", quantity: 3600 },
      ],
      findSku,
    );
    expect(r.ok && r.totalCents).toBe(590 * 1000 + 255 * 3600);
  });

  it("returns every issue instead of a price", () => {
    const r = priceOrder(
      [
        { sku: "WX-SB-S3-01", quantity: 105 },
        { sku: "NOPE", quantity: 10 },
      ],
      findSku,
    );
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(codes([...r.issues])).toEqual(["NOT_MULTIPLE_OF_INCREMENT", "UNKNOWN_SKU"]);
  });

  it("rejects a SKU total below MOQ", () => {
    const r = priceOrder([{ sku: "WX-HH-E-01", quantity: 480 }], findSku);
    expect(!r.ok && codes([...r.issues])).toEqual(["BELOW_MOQ"]);
  });

  it("rejects an empty order", () => {
    expect(priceOrder([], findSku).ok).toBe(false);
  });

  it("does not mutate its input", () => {
    const input = Object.freeze([Object.freeze({ sku: "WX-HH-E-01", quantity: 500 })]);
    expect(() => priceOrder(input, findSku)).not.toThrow();
  });
});
