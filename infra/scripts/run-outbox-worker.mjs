#!/usr/bin/env node
/**
 * CLI worker polling `outbox_events` (`rfq.created`, `quote.drafted`) via `processOutboxBatch`.
 *
 * Usage:
 *   node infra/scripts/run-outbox-worker.mjs           # continuous polling loop
 *   node infra/scripts/run-outbox-worker.mjs --once    # process one due batch and exit
 *
 * Environment:
 *   DATABASE_URL (or OUTBOX_DATABASE_URL / POSTGRES_HOST + POSTGRES_USER + POSTGRES_PASSWORD + POSTGRES_DB)
 *   OUTBOX_N8N_WEBHOOK_URL + INTERNAL_API_SECRET   (n8n relay mode)
 *   OR RFQ_TELEGRAM_CHAT_ID + TELEGRAM_BOT_TOKEN / RFQ_* channels (direct worker mode)
 *   OUTBOX_POLL_INTERVAL_MS                        (default 5000, min 250)
 *   OUTBOX_BATCH_SIZE                              (default 10, max 20)
 */
import { existsSync } from "node:fs";
import * as nodeModule from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "..", "..");
const srcRoot = path.join(repoRoot, "src");

function resolveTsCandidate(baseUrl) {
  for (const suffix of [".ts", ".tsx", "/index.ts"]) {
    const candidate = new URL(`${baseUrl.href}${suffix}`);
    if (existsSync(fileURLToPath(candidate))) return candidate.href;
  }
  return undefined;
}

if (typeof nodeModule.registerHooks === "function") {
  nodeModule.registerHooks({
    resolve(specifier, context, nextResolve) {
      try {
        return nextResolve(specifier, context);
      } catch (err) {
        if (specifier.startsWith("@/")) {
          const hit = resolveTsCandidate(pathToFileURL(path.join(srcRoot, specifier.slice(2))));
          if (hit) return nextResolve(hit, context);
        } else if (
          (specifier.startsWith("./") || specifier.startsWith("../")) &&
          context.parentURL
        ) {
          const hit = resolveTsCandidate(new URL(specifier, context.parentURL));
          if (hit) return nextResolve(hit, context);
        }
        throw err;
      }
    },
  });
} else {
  const hookSource = `
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
const srcRootUrl = ${JSON.stringify(`${pathToFileURL(srcRoot).href}/`)};
function pick(base) {
  for (const s of [".ts", ".tsx", "/index.ts"]) {
    const u = new URL(base.href + s);
    if (existsSync(fileURLToPath(u))) return u.href;
  }
}
export async function resolve(specifier, context, nextResolve) {
  try {
    return await nextResolve(specifier, context);
  } catch (err) {
    if (specifier.startsWith("@/")) {
      const hit = pick(new URL(specifier.slice(2), srcRootUrl));
      if (hit) return nextResolve(hit, context);
    } else if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL) {
      const hit = pick(new URL(specifier, context.parentURL));
      if (hit) return nextResolve(hit, context);
    }
    throw err;
  }
}`;
  nodeModule.register(
    `data:text/javascript;base64,${Buffer.from(hookSource).toString("base64")}`,
    import.meta.url,
  );
}

const [{ createPgPool }, { processOutboxBatch }, { outboxWorkerConfigFromEnv, runOutboxWorker }] =
  await Promise.all([
    import("../../src/lib/rfq/db.ts"),
    import("../../src/lib/rfq/outbox.ts"),
    import("../../src/lib/rfq/outbox-worker.ts"),
  ]);

const args = new Set(process.argv.slice(2));
if (args.has("--help") || args.has("-h")) {
  console.info("Usage: node infra/scripts/run-outbox-worker.mjs [--once]");
  process.exit(0);
}
const once = args.has("--once");

let pool;
try {
  const config = outboxWorkerConfigFromEnv(process.env);
  pool = createPgPool(config.databaseUrl);

  const controller = new AbortController();
  const stop = (sig) => {
    if (!controller.signal.aborted) {
      console.info(`outbox: received ${sig}, finishing current batch...`);
      controller.abort();
    }
  };
  process.once("SIGINT", () => stop("SIGINT"));
  process.once("SIGTERM", () => stop("SIGTERM"));

  console.info("outbox: worker started", {
    channels: config.channels.map((c) => c.channel),
    pollIntervalMs: config.pollIntervalMs,
    batchSize: config.batchSize,
    once,
  });

  await runOutboxWorker({
    pool,
    channels: config.channels,
    pollIntervalMs: config.pollIntervalMs,
    batchSize: config.batchSize,
    once,
    signal: controller.signal,
    runBatch: processOutboxBatch,
  });
} catch (err) {
  const message = err instanceof Error ? err.message : String(err);
  console.error("outbox: fatal error:", message.replace(/\/bot[^/\s]+/g, "/bot***"));
  process.exitCode = 1;
} finally {
  await pool?.end?.().catch(() => {});
}
