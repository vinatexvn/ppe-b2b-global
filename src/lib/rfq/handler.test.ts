import { describe, expect, it, vi } from "vitest";
import { createRfqHandler, createSlidingWindowLimiter, MAX_BODY_BYTES } from "./handler";
import type { RfqNotifier } from "./notify";
import { RFQ_REFERENCE } from "./reference";
import { createMemoryStore, type RfqStore } from "./store";

const rfq = {
  companyName: "ISC Depot LLC",
  email: "buyer@example.com",
  destinationCountry: "OM",
  incoterm: "CIF",
  destinationPort: "OMSOH",
  certificates: ["CQ", "CO"],
  lines: [
    { sku: "WX-SB-S3-01", quantity: 200, size: "42" },
    { sku: "WX-SB-S3-01", quantity: 100, size: "43" },
  ],
};

function setup(over: { store?: RfqStore; notifiers?: RfqNotifier[] } = {}) {
  const store = createMemoryStore();
  const tasks: (() => Promise<void>)[] = [];
  const log = vi.fn();
  const handle = createRfqHandler({
    store: over.store ?? store,
    notifiers: over.notifiers ?? [],
    now: () => new Date("2026-12-23T08:00:00Z"),
    schedule: (t) => tasks.push(t),
    log,
  });
  const call = (body: string, type = "application/json") =>
    handle(
      new Request("http://localhost/api/rfq", {
        method: "POST",
        headers: { "content-type": type },
        body,
      }),
    );
  return { store, tasks, log, call };
}

describe("RFQ handler", () => {
  it("201 with reference, shipping terms, and SKU totals without public prices", async () => {
    const { call, store } = setup();
    const res = await call(JSON.stringify(rfq));
    expect(res.status).toBe(201);
    expect(res.headers.get("cache-control")).toBe("no-store");
    const json = await res.json();
    expect(json.reference).toMatch(RFQ_REFERENCE);
    expect(json.reference.startsWith("RFQ-20261223-")).toBe(true);
    expect(json.receivedAt).toBe("2026-12-23T08:00:00.000Z");
    expect(json.shipping).toEqual({
      incoterm: "CIF",
      portOfLoading: "VNCLI",
      destinationPort: "OMSOH",
      certificates: ["CO", "CQ"],
    });
    expect(json.skus[0]).toEqual({ sku: "WX-SB-S3-01", totalQuantity: 300, moq: 300 });
    expect(json.totalUnits).toBe(300);
    expect("indicativeTotalCents" in json).toBe(false);
    expect(store.records).toHaveLength(1);
    expect(store.records[0]?.reference).toBe(json.reference);
    expect(store.records[0]?.input.shipping.incoterm).toBe("CIF");
  });

  it("never returns internal fields or price figures", async () => {
    const text = await (await setup().call(JSON.stringify(rfq))).text();
    expect(text).not.toMatch(/cost|margin|sam\b|supplier|unitPrice|TotalCents|\$/i);
  });

  it("422 with field paths when below 300 pcs MOQ and nothing stored", async () => {
    const { call, store } = setup();
    const res = await call(
      JSON.stringify({
        ...rfq,
        incoterm: "EXW",
        lines: [{ sku: "WX-SB-S3-01", quantity: 200, size: "42" }],
      }),
    );
    expect(res.status).toBe(422);
    const json = await res.json();
    expect(json.errors.map((e: { path: string }) => e.path)).toEqual([
      "incoterm",
      "lines[0].quantity",
    ]);
    expect(store.records).toHaveLength(0);
  });

  it("400 on broken JSON, 415 on wrong type, 413 on large body", async () => {
    const { call } = setup();
    expect((await call("{")).status).toBe(400);
    expect((await call(JSON.stringify(rfq), "text/plain")).status).toBe(415);
    expect((await call(JSON.stringify({ ...rfq, notes: "x".repeat(MAX_BODY_BYTES) }))).status).toBe(
      413,
    );
  });

  it("503 when the store fails, and no notification is sent", async () => {
    const notify = vi.fn(async () => {});
    const { call, tasks, log } = setup({
      store: { append: async () => Promise.reject(new Error("disk full")) },
      notifiers: [{ channel: "email", notify }],
    });
    const res = await call(JSON.stringify(rfq));
    expect(res.status).toBe(503);
    expect(tasks).toHaveLength(0);
    expect(log).toHaveBeenCalledWith("rfq: could not record submission", expect.any(Error));
  });

  it("notifies after the response; a failing channel is logged, others still run", async () => {
    const good = vi.fn(async () => {});
    const { call, tasks, log } = setup({
      notifiers: [
        { channel: "webhook", notify: async () => Promise.reject(new Error("webhook answered 500")) },
        { channel: "email", notify: good },
      ],
    });
    const res = await call(JSON.stringify(rfq));
    expect(res.status).toBe(201);
    expect(good).not.toHaveBeenCalled();
    expect(tasks).toHaveLength(1);
    await tasks[0]?.();
    expect(good).toHaveBeenCalledWith(expect.objectContaining({ type: "rfq.submitted" }));
    expect(log).toHaveBeenCalledWith(
      expect.stringMatching(/webhook notification failed for RFQ-20261223-/),
      "webhook answered 500",
    );
  });

  it("429 when an IP exceeds the sliding-window rate limit", async () => {
    const store = createMemoryStore();
    const handle = createRfqHandler({
      store,
      rateLimiter: createSlidingWindowLimiter({ maxRequests: 2, windowMs: 60_000 }),
      now: () => new Date("2026-12-23T08:00:00Z"),
    });
    const send = () =>
      handle(
        new Request("http://localhost/api/rfq", {
          method: "POST",
          headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.7" },
          body: JSON.stringify(rfq),
        }),
      );
    expect((await send()).status).toBe(201);
    expect((await send()).status).toBe(201);
    const blocked = await send();
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("retry-after")).toBe("60");
  });
});
