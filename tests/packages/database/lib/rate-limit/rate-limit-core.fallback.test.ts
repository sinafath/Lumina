
import { beforeEach, describe, expect, it, vi } from "vitest";

const { mockGetRedisClient, mockConsume } = vi.hoisted(() => ({
  mockGetRedisClient: vi.fn(),
  mockConsume: vi.fn(),
}));

vi.mock("@/database/lib/redis/redis-client", () => ({
  getRedisClient: mockGetRedisClient,
}));

vi.mock("rate-limiter-flexible", () => ({
  RateLimiterMemory: class {
    consume = mockConsume;
  },
  RateLimiterRedis: class {
    consume = vi.fn();
  },
}));

import { checkRateLimit, resetRateLimit } from "@/database/lib/rate-limit/rate-limit-core";

describe("rate limiter memory fallback", () => {
  beforeEach(async () => {
    vi.clearAllMocks();
    mockGetRedisClient.mockResolvedValue(null);
    mockConsume.mockResolvedValue(undefined);
    await resetRateLimit();
  });

  it("uses the memory limiter when Redis is unavailable", async () => {
    const result = await checkRateLimit("fallback-key", 5, 1000);

    expect(result.ok).toBe(true);
    expect(mockConsume).toHaveBeenCalledWith("fallback-key");
  });

  it("uses the memory limiter when Redis initialization fails", async () => {
    mockGetRedisClient.mockRejectedValue(new Error("Redis unavailable"));

    const result = await checkRateLimit("fallback-error", 5, 1000);

    expect(result.ok).toBe(true);
    expect(mockConsume).toHaveBeenCalledWith("fallback-error");
  });
});
