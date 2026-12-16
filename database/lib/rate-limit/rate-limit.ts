import "server-only";

import {
  checkRateLimit,
  getClientIpFromHeaders,
  resetRateLimit,
  type RateLimitResult,
} from "./rate-limit-core";
import type { RateLimitPolicy } from "./policies";
import { headers } from "next/headers";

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
    const headerList = await headers();
    return getClientIpFromHeaders(headerList);
  } catch {
    return "unknown";
  }
}

export async function checkIpRateLimit(
  policy: RateLimitPolicy,
): Promise<RateLimitResult> {
  if (process.env.NODE_ENV === "test" || process.env.VITEST) {
    return { ok: true };
  }

  const ip = await getClientIp();
  return checkRateLimit(
    `${policy.scope}:ip:${ip}`,
    policy.limit,
    policy.windowMs,
  );
}

