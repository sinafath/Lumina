import "server-only";

import { checkIpRateLimit } from "./rate-limit";
import type { RateLimitPolicy } from "./policies";

export async function enforceIpRateLimit(
  policy: RateLimitPolicy,
): Promise<void> {
  const result = await checkIpRateLimit(policy);
  if (!result.ok) {
    throw new Error("Too many requests. Please try again later.");
  }
}
