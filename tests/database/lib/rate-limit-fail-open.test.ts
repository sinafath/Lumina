import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";

vi.mock("@/database/lib/redis/redis-client", () => ({
  getRedisClient: vi.fn().mockResolvedValue(null),
}));
vi.mock("rate-limiter-flexible", () => ({
  RateLimiterMemory: class {
    async consume() {
      throw new Error("boom");
    }
  },
  RateLimiterRedis: class {
    async consume() {
      throw new Error("boom");
    }
  },
}));

import { checkRateLimit } from "@/database/lib/rate-limit/rate-limit-core";
import { checkIpRateLimit } from "@/database/lib/rate-limit/rate-limit";
import { RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit/policies";

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("checkRateLimit fail-open", () => {
  it("does not return ok when the limiter throws", async () => {
    const originalNodeEnv = process.env.NODE_ENV;
    const originalVitest = process.env.VITEST;
    (process.env as { NODE_ENV?: string }).NODE_ENV = "development";
    delete process.env.VITEST;
    try {
      const result = await checkRateLimit("key", 5, 1000);
      expect(result.ok).toBe(false);
    } finally {
      (process.env as { NODE_ENV?: string }).NODE_ENV = originalNodeEnv;
      if (originalVitest !== undefined) process.env.VITEST = originalVitest;
    }
  });
});

describe("checkIpRateLimit test-mode bypass", () => {
  it("does not bypass limits in test mode", async () => {
    const result = await checkIpRateLimit(RATE_LIMIT_POLICIES.loginIp);
    expect(result.ok).toBe(false);
  });
});