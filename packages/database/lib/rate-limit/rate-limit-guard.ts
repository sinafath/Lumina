import "server-only";

import { checkIpRateLimit } from "./rate-limit";
import type { RateLimitPolicy } from "./policies";

async function enforceIpRateLimit(policy: RateLimitPolicy) {
  const { ok } = await checkIpRateLimit(policy);

  if (!ok) {
    throw new Error("Too many requests");
  }
}

export { enforceIpRateLimit };
export default enforceIpRateLimit;
