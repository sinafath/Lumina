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

  it("rejects requests after the limit is exceeded", async () => {
    await checkRateLimit("behavior-over", 1, 1000);
    const result = await checkRateLimit("behavior-over", 1, 1000);

    expect(result.ok).toBe(false);
    expect(result.retryAfter).toBeGreaterThanOrEqual(1);
  });

  it("returns unknown when no trusted IP header exists", () => {
    const headers = {
      get: () => null,
    };

    expect(getClientIpFromHeaders(headers as never)).toBe("unknown");
  });

  it("returns unknown when x-real-ip is empty", () => {
    const headers = {
      get: (name: string) =>
        name === "x-real-ip" ? "   " : null,
    };

    expect(getClientIpFromHeaders(headers as never)).toBe("unknown");
  });

  it("allows requests up to the configured limit", async () => {
    expect((await checkRateLimit("boundary", 2, 1000)).ok).toBe(true);
    expect((await checkRateLimit("boundary", 2, 1000)).ok).toBe(true);
  });

  it("maintains independent limits for different identifiers", async () => {
    await checkRateLimit("user-a", 1, 1000);

    const result = await checkRateLimit("user-b", 1, 1000);

    expect(result.ok).toBe(true);
  });
});
