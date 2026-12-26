import { describe, expect, it, vi } from "vitest";
import {
  createRfqHandler,
  createSlidingWindowLimiter,
  isPreviewRequest,
  MAX_BODY_BYTES,
} from "./handler";
import type { RfqNotifier, RfqNotifyMode } from "./notify";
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

function setup(
  over: {
    store?: RfqStore;
    notifiers?: RfqNotifier[];
    notifyMode?: RfqNotifyMode;
    preview?: boolean;
  } = {},
) {
  const store = createMemoryStore();
  const tasks: (() => Promise<void>)[] = [];
  const log = vi.fn();
  const handle = createRfqHandler({
    store: over.store ?? store,
    notifiers: over.notifiers ?? [],
    ...(over.notifyMode && { notifyMode: over.notifyMode }),
    ...(over.preview !== undefined && { preview: over.preview }),
    now: () => new Date("2026-12-23T08:00:00Z"),
    schedule: (t) => tasks.push(t),
    log,
  });
  const call = (body: string, type = "application/json", key?: string) =>
    handle(
      new Request("http://localhost/api/rfq", {
        method: "POST",
        headers: { "content-type": type, ...(key !== undefined && { "idempotency-key": key }) },
        body,
      }),
    );
  return { store, tasks, log, handle, call };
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

  it("a repeated Idempotency-Key replays the first RFQ and does not notify again", async () => {
    const { call, store, tasks } = setup({
      notifiers: [{ channel: "email", notify: async () => {} }],
    });
    const send = () => call(JSON.stringify(rfq), "application/json", "attempt-0001");
    const first = await send();
    const second = await send();
    expect([first.status, second.status]).toEqual([201, 201]);
    expect(first.headers.get("idempotent-replayed")).toBeNull();
    expect(second.headers.get("idempotent-replayed")).toBe("true");
    expect(await second.json()).toEqual(await first.json());
    expect(store.records).toHaveLength(1);
    expect(store.events).toHaveLength(1);
    expect(tasks).toHaveLength(1);
  });

  it("409 when a key is reused with other content, 400 when the key is malformed", async () => {
    const { call, store } = setup();
    await call(JSON.stringify(rfq), "application/json", "attempt-0001");
    const other = JSON.stringify({ ...rfq, companyName: "Other Buyer Ltd" });
    const res = await call(other, "application/json", "attempt-0001");
    expect(res.status).toBe(409);
    expect(await res.text()).not.toContain("RFQ-");
    expect((await call(other, "application/json", "short")).status).toBe(400);
    expect(store.records).toHaveLength(1);
  });

  it("submissions without a key are always separate RFQs", async () => {
    const { call, store } = setup();
    await call(JSON.stringify(rfq));
    await call(JSON.stringify(rfq));
    expect(store.records).toHaveLength(2);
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

  it("skips direct Telegram/channel dispatch when notifyMode is outbox while persisting rfq.created", async () => {
    const telegram = vi.fn(async () => {});
    const { call, store, tasks } = setup({
      notifiers: [{ channel: "telegram", notify: telegram }],
      notifyMode: "outbox",
    });
    const res = await call(JSON.stringify(rfq));
    expect(res.status).toBe(201);
    expect(store.records).toHaveLength(1);
    expect(store.events).toHaveLength(1);
    expect(store.events[0]?.event_type).toBe("rfq.created");
    expect(tasks).toHaveLength(0);
    expect(telegram).not.toHaveBeenCalled();
  });

  it("suppresses notifications on .vercel.app preview requests and preview environments without blocking production hosts", async () => {
    const telegram = vi.fn(async () => {});
    const { handle, tasks } = setup({
      notifiers: [{ channel: "telegram", notify: telegram }],
    });

    const previewRequests = [
      new Request("https://ppe-b2b-global-git-feat.vercel.app/api/rfq", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(rfq),
      }),
      new Request("http://localhost/api/rfq", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-forwarded-host": "ppe-b2b-global.vercel.app",
        },
        body: JSON.stringify(rfq),
      }),
      new Request("https://vinatexvn.com/api/rfq", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          referer: "https://vinatexvn.com/preview/industries",
        },
        body: JSON.stringify(rfq),
      }),
    ];

    for (const req of previewRequests) {
      expect(isPreviewRequest(req)).toBe(true);
      const res = await handle(req);
      expect(res.status).toBe(201);
    }
    expect(tasks).toHaveLength(0);
    expect(telegram).not.toHaveBeenCalled();

    const prodReq = new Request("https://vinatexvn.com/api/rfq", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-host": "vinatexvn.com",
        origin: "https://vinatexvn.com",
      },
      body: JSON.stringify(rfq),
    });
    expect(isPreviewRequest(prodReq)).toBe(false);
    expect((await handle(prodReq)).status).toBe(201);
    expect(tasks).toHaveLength(1);
    await tasks[0]?.();
    expect(telegram).toHaveBeenCalledTimes(1);

    const previewEnvSetup = setup({
      notifiers: [{ channel: "telegram", notify: telegram }],
      preview: true,
    });
    expect((await previewEnvSetup.call(JSON.stringify(rfq))).status).toBe(201);
    expect(previewEnvSetup.tasks).toHaveLength(0);
  });
});
