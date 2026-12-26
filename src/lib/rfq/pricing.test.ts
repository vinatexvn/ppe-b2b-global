import { describe, expect, it } from "vitest";
import { findSku, type PpeSku } from "@/data/ppe-schema";
import { priceOrder, totalsBySku, validateLineQuantity, validateMoq, parseAmount, priceQuote } from "./pricing";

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

describe("priceQuote", () => {
  const line = (quantity: number, unitPrice: string) => ({ sku: "A", quantity, unitPrice });

  it("adds line totals and charges exactly", () => {
    expect(
      priceQuote({
        currency: "USD",
        lines: [line(300, "22.8"), line(3, "0.1")],
        charges: [{ label: "Freight", amount: "450" }],
      }),
    ).toEqual({
      lines: [
        { ...line(300, "22.8"), lineTotal: "6840.00" },
        { ...line(3, "0.1"), lineTotal: "0.30" },
      ],
      charges: [{ label: "Freight", amount: "450.00" }],
      total: "7290.30",
    });
  });

  it("rounds each line half up to the currency's decimals", () => {
    const total = (currency: "USD" | "VND", quantity: number, unitPrice: string) =>
      priceQuote({ currency, lines: [line(quantity, unitPrice)] }).total;
    expect(total("USD", 1, "0.0049")).toBe("0.00");
    expect(total("USD", 1, "0.005")).toBe("0.01");
    expect(total("USD", 300, "0.1255")).toBe("37.65");
    expect(total("VND", 1, "1000.5")).toBe("1001");
  });

  it("stays exact beyond the precision of JavaScript numbers", () => {
    const lines = [line(100_000_000, "999999999999.9999")];
    expect(priceQuote({ currency: "USD", lines }).total).toBe("99999999999999990000.00");
  });
});

describe("parseAmount", () => {
  it("accepts plain decimals only", () => {
    expect(parseAmount("22.8", 2)).toBe(2280n);
    expect(parseAmount("0", 2)).toBe(0n);
    for (const bad of [22.8, "", "-1", "+1", "1,000", "1e3", "01", ".5", "1.", " 1", "1.234", null]) {
      expect(parseAmount(bad, 2)).toBeUndefined();
    }
    expect(parseAmount("1.0", 0)).toBeUndefined();
  });
});
