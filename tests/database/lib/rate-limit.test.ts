import { describe, expect, it, vi, beforeEach } from "vitest";

vi.mock("@/database/lib/redis/redis-client", () => ({
  getRedisClient: vi.fn().mockResolvedValue(null),
}));

import {
  getClientIpFromHeaders,
  checkRateLimit,
  resetRateLimit,
} from "@/database/lib/rate-limit/rate-limit-core";

beforeEach(async () => {
  await resetRateLimit();
});

describe("rate limit core behavior", () => {
  it("returns the x-real-ip header when present", () => {
    const headers = {
      get: (name: string) =>
        name === "x-real-ip" ? " 203.0.113.10 " : null,
    };

    expect(getClientIpFromHeaders(headers as never)).toBe("203.0.113.10");
  });

  it("does not trust x-forwarded-for", () => {
    const headers = {
      get: (name: string) =>
        name === "x-forwarded-for" ? "1.2.3.4" : null,
    };

    expect(getClientIpFromHeaders(headers as never)).not.toBe("1.2.3.4");
    expect(getClientIpFromHeaders(headers as never)).toBe("unknown");
  });

  it("allows requests under the limit", async () => {
    const result = await checkRateLimit("behavior-under", 2, 1000);

    expect(result.ok).toBe(true);
  });

  it("rejects requests after the limit is exceeded", async () => {
    await checkRateLimit("behavior-over", 1, 1000);
    const result = await checkRateLimit("behavior-over", 1, 1000);

    expect(result.ok).toBe(false);
    expect(result.retryAfter).toBeGreaterThanOrEqual(1);
  });
});
