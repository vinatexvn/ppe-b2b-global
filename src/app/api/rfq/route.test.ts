import { describe, expect, it } from "vitest";
import { MAX_BODY_BYTES, POST } from "./route";

const call = (body: string, type = "application/json") =>
  POST(new Request("http://localhost/api/rfq", { method: "POST", headers: { "content-type": type }, body }));

const rfq = {
  companyName: "ISC Depot LLC",
  email: "buyer@example.com",
  destinationCountry: "OM",
  lines: [
    { sku: "WX-SB-S3-01", quantity: 300, size: "42" },
    { sku: "WX-SB-S3-01", quantity: 200, size: "43" },
  ],
};

describe("POST /api/rfq", () => {
  it("returns 201 with indicative pricing on the SKU total", async () => {
    const res = await call(JSON.stringify(rfq));
    expect(res.status).toBe(201);
    expect(res.headers.get("cache-control")).toBe("no-store");
    const json = await res.json();
    expect(json.rfqId).toMatch(/^[0-9a-f-]{36}$/);
    expect(json.currency).toBe("USD");
    expect(json.skus[0]).toMatchObject({ sku: "WX-SB-S3-01", totalQuantity: 500, unitPriceCents: 2280 });
    expect(json.indicativeTotalCents).toBe(2280 * 500);
  });

  it("never returns internal fields", async () => {
    const text = await (await call(JSON.stringify(rfq))).text();
    expect(text).not.toMatch(/cost|margin|sam\b|supplier/i);
  });

  it("422 with field paths on invalid input", async () => {
    const res = await call(JSON.stringify({ ...rfq, lines: [{ sku: "WX-SB-S3-01", quantity: 100, size: "42" }] }));
    expect(res.status).toBe(422);
    const json = await res.json();
    expect(json.errors).toEqual([{ path: "lines[0].quantity", message: expect.stringMatching(/minimum order of 200/) }]);
  });

  it("400 on broken JSON, 415 on wrong type, 413 on large body", async () => {
    expect((await call("{")).status).toBe(400);
    expect((await call(JSON.stringify(rfq), "text/plain")).status).toBe(415);
    expect((await call(JSON.stringify({ ...rfq, notes: "x".repeat(MAX_BODY_BYTES) }))).status).toBe(413);
  });
});
