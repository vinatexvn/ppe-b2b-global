import { describe, expect, it } from "vitest";
import { quoteMismatches, storedQuoteLines, storedRfqItems } from "./quote-match";

const line = (sku: string, quantity: number) => ({ sku, quantity });

describe("quoteMismatches", () => {
  it("accepts the same SKU totals in any order and split", () => {
    const requested = [line("A", 100), line("B", 300), line("A", 200)];
    expect(quoteMismatches(requested, [line("B", 300), line("A", 300)])).toEqual([]);
    expect(quoteMismatches([line("A", 300)], [line("A", 250), line("A", 50)])).toEqual([]);
  });

  it("lists every missing, unexpected and differing SKU once, with totals", () => {
    const requested = [line("A", 300), line("B", 100), line("B", 200), line("C", 300)];
    const quoted = [line("X", 10), line("C", 300), line("B", 299), line("X", 5)];
    expect(quoteMismatches(requested, quoted)).toEqual([
      { code: "MISSING_SKU", sku: "A", requestedQuantity: 300, quotedQuantity: 0 },
      { code: "QUANTITY_MISMATCH", sku: "B", requestedQuantity: 300, quotedQuantity: 299 },
      { code: "UNEXPECTED_SKU", sku: "X", requestedQuantity: 0, quotedQuantity: 15 },
    ]);
  });

  it("compares SKU codes exactly", () => {
    expect(quoteMismatches([line("A", 1)], [line("a", 1)]).map((m) => m.code)).toEqual([
      "MISSING_SKU",
      "UNEXPECTED_SKU",
    ]);
  });
});

describe("storedRfqItems", () => {
  it("reads sku and quantity of stored lines", () => {
    expect(storedRfqItems([{ sku: "A", quantity: 300, size: "42", color: "Black" }])).toEqual([
      line("A", 300),
    ]);
  });

  it.each([
    ["missing", undefined],
    ["empty", []],
    ["not a list", { sku: "A", quantity: 1 }],
    ["a null line", [null]],
    ["a line without sku", [{ quantity: 1 }]],
    ["a text quantity", [{ sku: "A", quantity: "300" }]],
  ])("throws when items are %s", (_, items) => {
    expect(() => storedRfqItems(items)).toThrow("crm_rfqs.items");
  });
});

describe("storedQuoteLines", () => {
  it("reads sku and quantity of the stored quote", () => {
    const lines = [{ sku: "A", quantity: 300, unitPrice: "1.00", lineTotal: "300.00" }];
    expect(storedQuoteLines({ lines })).toEqual([line("A", 300)]);
  });

  it.each([null, {}, { lines: [] }, { lines: [{ sku: "A" }] }])("throws on %j", (draft) => {
    expect(() => storedQuoteLines(draft)).toThrow("crm_rfqs.draft_quote.lines");
  });
});
