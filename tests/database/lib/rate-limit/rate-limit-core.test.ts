import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";

vi.mock("@/database/lib/redis-client", () => ({
  getRedisClient: async () => {
    throw new Error("no redis");
  },
}));

import {
  checkRateLimit,
  getClientIpFromHeaders,
  resetRateLimit,
} from "@/database/lib/rate-limit/rate-limit-core";

describe("rate-limit core", () => {
  beforeEach(async () => {
    delete (process.env as Record<string, string | undefined>).VITEST;
    Object.defineProperty(process.env, "NODE_ENV", { value: "production", writable: true });
    await resetRateLimit();
  });

  afterEach(async () => {
    process.env.VITEST = "true";
    Object.defineProperty(process.env, "NODE_ENV", { value: "test", writable: true });
    await resetRateLimit();
  });

  it("allows requests under the limit", async () => {
    const r = await checkRateLimit("k1", 2, 60000);
    expect(r.ok).toBe(true);
  });

  it("blocks after the limit is reached", async () => {
    await checkRateLimit("k2", 1, 60000);
    const r = await checkRateLimit("k2", 1, 60000);
    expect(r.ok).toBe(false);
    expect(typeof r.retryAfter).toBe("number");
  });

  it("tracks keys independently", async () => {
    await checkRateLimit("a", 1, 60000);
    const r = await checkRateLimit("b", 1, 60000);
    expect(r.ok).toBe(true);
  });

  it("resetRateLimit clears a specific key", async () => {
    await checkRateLimit("k3", 1, 60000);
    await resetRateLimit("k3");
    const r = await checkRateLimit("k3", 1, 60000);
    expect(r.ok).toBe(true);
  });

  it("resetRateLimit with no key clears all", async () => {
    await checkRateLimit("k4", 1, 60000);
    await resetRateLimit();
    const r = await checkRateLimit("k4", 1, 60000);
    expect(r.ok).toBe(true);
  });

  describe("getClientIpFromHeaders", () => {
    it("uses first IP from x-forwarded-for", () => {
      const h = new Headers({ "x-forwarded-for": "1.2.3.4, 5.6.7.8" });
      expect(getClientIpFromHeaders(h)).toBe("1.2.3.4");
    });

    it("falls back to x-real-ip", () => {
      const h = new Headers({ "x-real-ip": "9.9.9.9" });
      expect(getClientIpFromHeaders(h)).toBe("9.9.9.9");
    });

    it("returns unknown when no headers", () => {
      expect(getClientIpFromHeaders(new Headers())).toBe("unknown");
    });

    it("trims whitespace", () => {
      const h = new Headers({ "x-forwarded-for": "  1.2.3.4  , 5.6.7.8" });
      expect(getClientIpFromHeaders(h)).toBe("1.2.3.4");
    });
  });
});
