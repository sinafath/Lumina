import { RateLimitPolicy } from "../policies";
import { checkIpRateLimit } from "../rate-limit";
import { checkRateLimit } from "../rate-limit-core";

async function checkUserRateLimit(
  emailPolicy: RateLimitPolicy,
  ipPolicy: RateLimitPolicy,
  email: string,
) {
  const [emailResult, ipResult] = await Promise.all([
    checkRateLimit(
      `${emailPolicy.scope}:${email.toLowerCase()}`,
      emailPolicy.limit,
      emailPolicy.windowMs,
    ),
    checkIpRateLimit(ipPolicy),
  ]);

  return {
    isAllowed: emailResult.ok && ipResult.ok,
  };
}
export default checkUserRateLimit