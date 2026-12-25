import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildRobotsMetadata, shouldBlockIndexing } from "./seo";

/**
 * Reads the incoming HTTP Host / X-Forwarded-Host header in a Next.js Server Component
 * or Metadata route handler.
 */
export async function resolveRequestHost(): Promise<string | null> {
  const headerList = await headers();
  return headerList.get("x-forwarded-host") ?? headerList.get("host");
}

/**
 * Returns `true` when search/AI indexing must be blocked (non-production env,
 * non-official host such as `.vercel.app` / staging / localhost, or draft/preview path).
 */
export async function isRequestIndexingBlocked(pathname?: string): Promise<boolean> {
  const host = await resolveRequestHost();
  return shouldBlockIndexing({
    vercelEnv: process.env.VERCEL_ENV,
    host,
    pathname,
  });
}

/**
 * Resolves Next.js Metadata `robots` policy for the current environment, request host,
 * and optional route pathname.
 */
export async function resolveRobotsMetadata(
  pathname?: string,
): Promise<NonNullable<Metadata["robots"]>> {
  const host = await resolveRequestHost();
  return buildRobotsMetadata({
    vercelEnv: process.env.VERCEL_ENV,
    host,
    pathname,
  });
}
