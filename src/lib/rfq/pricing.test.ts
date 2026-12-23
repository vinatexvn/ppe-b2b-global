import { describe, expect, it } from "vitest";
import { findSku, type PpeSku } from "@/data/ppe-schema";
import { priceOrder, totalsBySku, validateLineQuantity, validateMoq } from "./pricing";

const boot = findSku("WX-SB-S3-01") as PpeSku; // MOQ 300, x10
const vest = findSku("WX-AP-RF002") as PpeSku; // MOQ 300, x20
const codes = (r: { code: string }[]) => r.map((i) => i.code);

describe("validateLineQuantity / validateMoq", () => {
  it("accepts whole multiples of the pack size", () => {
    expect(validateLineQuantity(boot, 10)).toEqual([]);
    expect(validateLineQuantity(vest, 300)).toEqual([]);
  });
  it("rejects fractions, zero, negatives, NaN and odd packs", () => {
    expect(codes(validateLineQuantity(boot, 10.5))).toEqual(["NOT_INTEGER"]);
    expect(codes(validateLineQuantity(boot, Number.NaN))).toEqual(["NOT_INTEGER"]);
    expect(codes(validateLineQuantity(boot, 0))).toEqual(["NOT_POSITIVE"]);
    expect(codes(validateLineQuantity(boot, -20))).toEqual(["NOT_POSITIVE"]);
    expect(codes(validateLineQuantity(boot, 305))).toEqual(["NOT_MULTIPLE_OF_INCREMENT"]);
    expect(codes(validateLineQuantity(vest, 310))).toEqual(["NOT_MULTIPLE_OF_INCREMENT"]);
  });
  it("checks 300 pcs MOQ on the total, inclusive", () => {
    expect(validateMoq(boot, 300)).toEqual([]);
    expect(codes(validateMoq(boot, 290))).toEqual(["BELOW_MOQ"]);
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

describe("priceOrder (offline quote quantity & MOQ validation)", () => {
  it("summarises SKU totals and totalUnits without exposing prices", () => {
    const r = priceOrder(
      [
        { sku: "WX-SB-S3-01", quantity: 200, size: "42" },
        { sku: "WX-SB-S3-01", quantity: 100, size: "43" },
      ],
      findSku,
    );
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.skus).toEqual([{ sku: "WX-SB-S3-01", totalQuantity: 300, moq: 300 }]);
    expect(r.totalUnits).toBe(300);
    expect("totalCents" in r).toBe(false);
  });

  it("lets several small lines reach the 300 pcs MOQ together", () => {
    const lines = ["S", "M", "L"].map((size) => ({ sku: "WX-CV-FR-01", quantity: 100, size }));
    const r = priceOrder(lines, findSku);
    expect(r.ok && r.skus[0]?.totalQuantity).toBe(300);
  });

  it("totals several SKUs in total requested pieces", () => {
    const r = priceOrder(
      [
        { sku: "WX-AP-RF002", quantity: 300 },
        { sku: "WX-SB-S3-01", quantity: 600 },
      ],
      findSku,
    );
    expect(r.ok && r.totalUnits).toBe(900);
  });

  it("returns every issue when quantities are invalid", () => {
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

  it("rejects a SKU total below 300 pcs MOQ", () => {
    const r = priceOrder([{ sku: "WX-AP-RF002", quantity: 280 }], findSku);
    expect(!r.ok && codes([...r.issues])).toEqual(["BELOW_MOQ"]);
  });

  it("rejects an empty order", () => {
    expect(priceOrder([], findSku).ok).toBe(false);
  });

  it("does not mutate its input", () => {
    const input = Object.freeze([Object.freeze({ sku: "WX-AP-RF002", quantity: 300 })]);
    expect(() => priceOrder(input, findSku)).not.toThrow();
  });
});
