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
 * Returns `true` when search indexing must be blocked (VERCEL_ENV !== "production"
 * or request host ends with ".vercel.app").
 */
export async function isRequestIndexingBlocked(): Promise<boolean> {
  const host = await resolveRequestHost();
  return shouldBlockIndexing({
    vercelEnv: process.env.VERCEL_ENV,
    host,
  });
}

/**
 * Resolves Next.js Metadata `robots` policy for the current environment and request host.
 */
export async function resolveRobotsMetadata(): Promise<NonNullable<Metadata["robots"]>> {
  const host = await resolveRequestHost();
  return buildRobotsMetadata({
    vercelEnv: process.env.VERCEL_ENV,
    host,
  });
}
