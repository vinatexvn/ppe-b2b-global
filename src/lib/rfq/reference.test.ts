import { describe, expect, it } from "vitest";
import { generateRfqReference, isRfqReference } from "./reference";

describe("generateRfqReference", () => {
  it("uses the UTC date and Crockford base32", () => {
    const bytes = () => new Uint8Array([0, 1, 10, 17, 18, 31, 32, 255]);
    expect(generateRfqReference(new Date("2026-12-23T23:30:00-05:00"), bytes)).toBe("RFQ-20261224-01AHJZ0Z");
  });

  it("produces valid, distinct references from the real random source", () => {
    const d = new Date("2026-12-23T00:00:00Z");
    const refs = new Set(Array.from({ length: 1000 }, () => generateRfqReference(d)));
    expect(refs.size).toBe(1000);
    for (const r of refs) expect(isRfqReference(r)).toBe(true);
  });

  it("rejects a short random source and malformed references", () => {
    expect(() => generateRfqReference(new Date(), () => new Uint8Array(3))).toThrow();
    expect(isRfqReference("RFQ-20261223-ILOU0000")).toBe(false);
    expect(isRfqReference(42)).toBe(false);
  });
});
