import "server-only";

import { checkIpRateLimit } from "./rate-limit";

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
