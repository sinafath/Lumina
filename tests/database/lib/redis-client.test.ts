import { describe, expect, it, vi } from "vitest";

describe("redis client behavior", () => {
  it("returns null when REDIS_URL is missing", async () => {
    const original = process.env.REDIS_URL;
    delete process.env.REDIS_URL;
    vi.resetModules();

    try {
      const module = await import("@/database/lib/redis/redis-client");
      await expect(module.getRedisClient()).resolves.toBeNull();
    } finally {
      if (original !== undefined) process.env.REDIS_URL = original;
    }
  });
});
