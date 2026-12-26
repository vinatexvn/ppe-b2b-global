import { describe, expect, it, vi } from "vitest";
import type { PgPool } from "./db";
import type { OutboxBatchResult, OutboxChannel } from "./outbox";
import {
  DEFAULT_BATCH_SIZE,
  DEFAULT_POLL_INTERVAL_MS,
  MIN_POLL_INTERVAL_MS,
  outboxDatabaseUrlFromEnv,
  outboxWorkerConfigFromEnv,
  runOutboxWorker,
} from "./outbox-worker";

const dummyPool: PgPool = {
  connect: async () => ({ query: async () => ({ rows: [] }), release() {} }),
};
const dummyChannel: OutboxChannel = {
  channel: "telegram",
  accepts: ["rfq.created"],
  deliver: async () => {},
};

describe("outboxDatabaseUrlFromEnv & outboxWorkerConfigFromEnv", () => {
  it("resolves OUTBOX_DATABASE_URL, Docker POSTGRES_HOST with URL-encoded credentials, or DATABASE_URL", () => {
    expect(
      outboxDatabaseUrlFromEnv({
        OUTBOX_DATABASE_URL: "postgresql://override/db",
        POSTGRES_HOST: "postgres",
        DATABASE_URL: "postgresql://fallback/db",
      }),
    ).toBe("postgresql://override/db");

    expect(
      outboxDatabaseUrlFromEnv({
        POSTGRES_HOST: "postgres",
        POSTGRES_PORT: "5432",
        POSTGRES_USER: "erp_app_rw",
        POSTGRES_PASSWORD: "p@ss:w/rd#1",
        POSTGRES_DB: "ppe_b2b",
      }),
    ).toBe("postgresql://erp_app_rw:p%40ss%3Aw%2Frd%231@postgres:5432/ppe_b2b");

    expect(outboxDatabaseUrlFromEnv({ DATABASE_URL: "postgresql://vps:5432/ppe_b2b" })).toBe(
      "postgresql://vps:5432/ppe_b2b",
    );

    // docker-compose blanks POSTGRES_HOST so the worker reads Neon, not the n8n database on the VPS
    expect(
      outboxDatabaseUrlFromEnv({
        POSTGRES_HOST: "",
        POSTGRES_USER: "erp_app_rw",
        POSTGRES_DB: "ppe_b2b",
        DATABASE_URL: "postgresql://ep-x.neon.tech/neondb",
      }),
    ).toBe("postgresql://ep-x.neon.tech/neondb");
    expect(() => outboxDatabaseUrlFromEnv({})).toThrow(/DATABASE_URL/);
    expect(() => outboxDatabaseUrlFromEnv({ POSTGRES_HOST: "postgres" })).toThrow(/POSTGRES_USER/);
  });

  it("validates channels, poll interval and batch size bounds", () => {
    const cfg = outboxWorkerConfigFromEnv({
      DATABASE_URL: "postgresql://vps:5432/ppe_b2b",
      TELEGRAM_BOT_TOKEN: "123:abc",
      RFQ_TELEGRAM_CHAT_ID: "-100999",
      OUTBOX_POLL_INTERVAL_MS: "100",
      OUTBOX_BATCH_SIZE: "50",
    });
    expect(cfg.channels.map((c) => c.channel)).toEqual(["telegram"]);
    expect(cfg.pollIntervalMs).toBe(MIN_POLL_INTERVAL_MS);
    expect(cfg.batchSize).toBe(20);

    const defaults = outboxWorkerConfigFromEnv({
      DATABASE_URL: "postgresql://vps:5432/ppe_b2b",
      OUTBOX_N8N_WEBHOOK_URL: "https://n8n.vinatexvn.com/webhook/rfq",
      INTERNAL_API_SECRET: "s3cret",
    });
    expect(defaults.pollIntervalMs).toBe(DEFAULT_POLL_INTERVAL_MS);
    expect(defaults.batchSize).toBe(DEFAULT_BATCH_SIZE);

    expect(() =>
      outboxWorkerConfigFromEnv({ DATABASE_URL: "postgresql://vps:5432/ppe_b2b" }),
    ).toThrow(/no delivery channel/);
    expect(() =>
      outboxWorkerConfigFromEnv({
        DATABASE_URL: "postgresql://vps:5432/ppe_b2b",
        TELEGRAM_BOT_TOKEN: "123:abc",
        RFQ_TELEGRAM_CHAT_ID: "-100999",
        VERCEL_ENV: "preview",
      }),
    ).toThrow(/no delivery channel/);
    expect(() =>
      outboxWorkerConfigFromEnv({
        DATABASE_URL: "postgresql://vps:5432/ppe_b2b",
        TELEGRAM_BOT_TOKEN: "123:abc",
        RFQ_TELEGRAM_CHAT_ID: "-100999",
        OUTBOX_POLL_INTERVAL_MS: "abc",
      }),
    ).toThrow(/OUTBOX_POLL_INTERVAL_MS/);
  });
});

describe("runOutboxWorker", () => {
  it("runs a single batch in once mode and rethrows batch failures", async () => {
    const runBatch = vi.fn(
      async (): Promise<OutboxBatchResult> => ({ claimed: 2, dispatched: 2, retrying: 0, failed: 0 }),
    );
    const sleep = vi.fn(async () => {});
    const log = vi.fn();

    const totals = await runOutboxWorker({
      pool: dummyPool,
      channels: [dummyChannel],
      once: true,
      runBatch,
      sleep,
      log,
    });
    expect(totals).toEqual({ claimed: 2, dispatched: 2, retrying: 0, failed: 0 });
    expect(runBatch).toHaveBeenCalledOnce();
    expect(sleep).not.toHaveBeenCalled();

    runBatch.mockRejectedValueOnce(new Error("db offline"));
    await expect(
      runOutboxWorker({
        pool: dummyPool,
        channels: [dummyChannel],
        once: true,
        runBatch,
        sleep,
        log,
      }),
    ).rejects.toThrow("db offline");
  });

  it("drains full batches immediately without sleeping, then sleeps when idle and stops on abort", async () => {
    const controller = new AbortController();
    const batches: OutboxBatchResult[] = [
      { claimed: 5, dispatched: 5, retrying: 0, failed: 0 }, // full batch -> immediate drain
      { claimed: 2, dispatched: 2, retrying: 0, failed: 0 }, // partial batch -> sleep
    ];
    let index = 0;
    const runBatch = vi.fn(async (): Promise<OutboxBatchResult> => {
      return batches[index++] ?? { claimed: 0, dispatched: 0, retrying: 0, failed: 0 };
    });
    const sleep = vi.fn(async () => {
      controller.abort();
    });
    const log = vi.fn();

    const totals = await runOutboxWorker({
      pool: dummyPool,
      channels: [dummyChannel],
      batchSize: 5,
      pollIntervalMs: 3000,
      signal: controller.signal,
      runBatch,
      sleep,
      log,
    });

    expect(runBatch).toHaveBeenCalledTimes(2);
    expect(sleep).toHaveBeenCalledExactlyOnceWith(3000, controller.signal);
    expect(totals).toEqual({ claimed: 7, dispatched: 7, retrying: 0, failed: 0 });
  });

  it("logs redacted transient errors and continues polling until stopped", async () => {
    const controller = new AbortController();
    let calls = 0;
    const runBatch = vi.fn(async (): Promise<OutboxBatchResult> => {
      calls++;
      if (calls === 1) {
        throw new Error(
          "connect failed postgresql://erp_app_rw:TOPSECRET@postgres:5432/ppe_b2b via /bot999:BOTSECRET/sendMessage",
        );
      }
      controller.abort();
      return { claimed: 1, dispatched: 1, retrying: 0, failed: 0 };
    });
    const sleep = vi.fn(async () => {});
    const log = vi.fn();

    const totals = await runOutboxWorker({
      pool: dummyPool,
      channels: [dummyChannel],
      signal: controller.signal,
      runBatch,
      sleep,
      log,
    });

    expect(totals).toEqual({ claimed: 1, dispatched: 1, retrying: 0, failed: 0 });
    expect(sleep).toHaveBeenCalledOnce();
    const dump = JSON.stringify(log.mock.calls);
    expect(dump).not.toContain("TOPSECRET");
    expect(dump).not.toContain("BOTSECRET");
  });
});
