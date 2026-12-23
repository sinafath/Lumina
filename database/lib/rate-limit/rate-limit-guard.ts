import "server-only";

import { checkIpRateLimit } from "./rate-limit";
import type { RateLimitPolicy } from "./policies";
import { code } from "@/ui/components/Form/FormAction";

interface enforceIpRateLimitError {
  code?: code
  message: string
  success: boolean
}

export async function enforceIpRateLimit(
  policy: RateLimitPolicy,
): Promise<void> {
  const result = await checkIpRateLimit(policy);
  if (!result.ok) {
    if (result.code === "RATE_LIMITED") {
      throw {
        message: "Too many requests. Please try again later.",
        code: "RATE_LIMITED" as const,
        success: false,
      } as enforceIpRateLimitError;
    }
    throw {
      message: "Rate limit check failed",
      success: false,
      code: "UNEXPECTED"
    } as enforceIpRateLimitError
  }
}
