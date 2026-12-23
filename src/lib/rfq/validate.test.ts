import { describe, expect, it } from "vitest";
import { cleanText, parseRfq } from "./validate";

const valid = () => ({
  companyName: "ISC Depot LLC",
  contactName: "Procurement",
  email: "Buyer@Example.com",
  destinationCountry: "om",
  incoterm: "CIF",
  destinationPort: "OM SOH",
  certificates: ["CO"],
  lines: [
    { sku: "WX-CV-FR-01", quantity: 150, size: "L", color: "Navy" },
    { sku: "WX-CV-FR-01", quantity: 150, size: "XL", color: "Navy" },
    { sku: "WX-AP-RF002", quantity: 500, color: "Hi-Vis Lime" },
  ],
  notes: "Need <b>CE</b> certificates",
});

const paths = (r: ReturnType<typeof parseRfq>) => (r.ok ? [] : r.errors.map((e) => e.path));

describe("parseRfq", () => {
  it("accepts a valid RFQ and normalises it", () => {
    const r = parseRfq(valid());
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.value.email).toBe("buyer@example.com");
    expect(r.value.destinationCountry).toBe("OM");
    expect(r.value.notes).toBe("Need CE certificates");
    expect(r.value.shipping).toEqual({ incoterm: "CIF", portOfLoading: "VNCLI", destinationPort: "OMSOH", certificates: ["CO"] });
    // single-size SKU gets its only size filled in
    expect(r.value.lines[2]).toEqual({ sku: "WX-AP-RF002", quantity: 500, size: "Universal (One Size)", color: "Hi-Vis Lime" });
  });

  it("requires company name, email, country and lines", () => {
    expect(paths(parseRfq({}))).toEqual(["companyName", "email", "destinationCountry", "incoterm", "lines"]);
  });

  it("checks shipping terms against the destination country", () => {
    expect(paths(parseRfq({ ...valid(), destinationPort: "AEJEA" }))).toEqual(["destinationPort"]);
    expect(paths(parseRfq({ ...valid(), destinationPort: undefined }))).toEqual(["destinationPort"]);
    expect(paths(parseRfq({ ...valid(), incoterm: "FOB", destinationPort: undefined }))).toEqual([]);
    expect(paths(parseRfq({ ...valid(), certificates: ["CO", "ISO"] }))).toEqual(["certificates[1]"]);
  });

  it("keeps company and contact names on one line", () => {
    const r = parseRfq({ ...valid(), companyName: "ISC\r\nDepot", contactName: "A\nB" });
    expect(r.ok && [r.value.companyName, r.value.contactName]).toEqual(["ISC Depot", "A B"]);
  });

  it("rejects non-objects", () => {
    for (const b of [null, "x", 1, []]) expect(parseRfq(b).ok).toBe(false);
  });

  it("rejects unknown fields at both levels", () => {
    const b = { ...valid(), price: 1, lines: [{ ...valid().lines[0], quantity: 300, unitPrice: 1 }] };
    expect(paths(parseRfq(b))).toEqual(["price", "lines[0].unitPrice"]);
  });

  it("checks company name length after removing HTML", () => {
    expect(paths(parseRfq({ ...valid(), companyName: "<i>A</i>" }))).toEqual(["companyName"]);
    expect(paths(parseRfq({ ...valid(), companyName: "x".repeat(201) }))).toEqual(["companyName"]);
  });

  it("validates email and country", () => {
    expect(paths(parseRfq({ ...valid(), email: "not-an-email" }))).toEqual(["email"]);
    expect(paths(parseRfq({ ...valid(), destinationCountry: "UK" }))).toEqual(["destinationCountry"]);
    expect(paths(parseRfq({ ...valid(), destinationCountry: 84 }))).toEqual(["destinationCountry"]);
  });

  it("applies MOQ to the SKU total, not each line", () => {
    const b = valid();
    b.lines[1] = { ...b.lines[1]!, quantity: 140 };
    const r = parseRfq(b);
    expect(paths(r)).toEqual(["lines[0].quantity"]);
    expect(!r.ok && r.errors[0]?.message).toMatch(/minimum order of 300/);
  });

  it("checks pack size, whole numbers and type per line", () => {
    const b = { ...valid(), lines: [{ sku: "WX-AP-RF002", quantity: 510, color: "Hi-Vis Lime" }, { sku: "WX-AP-RF002", quantity: "500", color: "Hi-Vis Orange" }] };
    expect(paths(parseRfq(b))).toEqual(["lines[0].quantity", "lines[1].quantity"]);
  });

  it("requires size and colour when a SKU has several, and only allowed values", () => {
    const b = { ...valid(), lines: [{ sku: "WX-CV-FR-01", quantity: 300 }, { sku: "WX-SB-S3-01", quantity: 300, size: "50" }] };
    expect(paths(parseRfq(b))).toEqual(["lines[0].size", "lines[0].color", "lines[1].size"]);
  });

  it("rejects unknown SKUs, duplicates, empty and oversized line lists", () => {
    expect(paths(parseRfq({ ...valid(), lines: [{ sku: "WX-XX", quantity: 10 }] }))).toEqual(["lines[0].sku"]);
    const dup = valid();
    dup.lines[1] = { ...dup.lines[0]! };
    expect(paths(parseRfq(dup))).toEqual(["lines[1]"]);
    expect(paths(parseRfq({ ...valid(), lines: [] }))).toEqual(["lines"]);
    const many = Array.from({ length: 51 }, () => ({ sku: "WX-AP-RF002", quantity: 500, color: "Hi-Vis Lime" }));
    expect(paths(parseRfq({ ...valid(), lines: many }))).toEqual(["lines"]);
  });
});

describe("cleanText", () => {
  it("strips tags and control characters, keeps line breaks", () => {
    expect(cleanText("  <script>x</script>a\u0007  b\nc ")).toBe("xa b\nc");
  });
});
