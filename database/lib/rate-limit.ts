import "server-only";

import {
  checkRateLimit,
  getClientIpFromHeaders,
  resetRateLimit,
  type RateLimitResult,
} from "./rate-limit-core";

export {
  checkRateLimit,
  getClientIpFromHeaders,
  resetRateLimit,
  type RateLimitResult,
};

export async function getClientIp(): Promise<string> {
  if (process.env.NODE_ENV === "test" || process.env.VITEST) {
    return "unknown";
  }

  try {
    const { headers } = await import("next/headers");
    const headerList = await headers();
    return getClientIpFromHeaders(headerList);
  } catch {
    return "unknown";
  }
}

export async function checkIpRateLimit(
  scope: string,
  limit: number,
  windowMs: number,
): Promise<RateLimitResult> {
  if (process.env.NODE_ENV === "test" || process.env.VITEST) {
    return { ok: true };
  }

  const ip = await getClientIp();
  return checkRateLimit(`${scope}:ip:${ip}`, limit, windowMs);
}

export async function enforceIpRateLimit(
  scope: string,
  limit: number,
  windowMs: number,
): Promise<void> {
  const result = await checkIpRateLimit(scope, limit, windowMs);
  if (!result.ok) {
    throw new Error("Too many requests. Please try again later.");
  }
}
