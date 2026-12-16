import { describe, expect, it, vi } from "vitest";

const mockCheckIpRateLimit = vi.fn();
vi.mock("@/database/lib/rate-limit/rate-limit", () => ({
  checkIpRateLimit: (...args: unknown[]) => mockCheckIpRateLimit(...args),
}));

import { enforceIpRateLimit } from "@/database/lib/rate-limit/rate-limit-guard";
import { RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit/policies";

describe("rate limit guard behavior", () => {
  it("throws when the rate limit is exceeded", async () => {
    mockCheckIpRateLimit.mockResolvedValue({ ok: false });

    await expect(
      enforceIpRateLimit(RATE_LIMIT_POLICIES.loginIp),
    ).rejects.toThrow("Too many requests");
  });

  it("does not throw when the rate limit is available", async () => {
    mockCheckIpRateLimit.mockResolvedValue({ ok: true });

    await expect(
      enforceIpRateLimit(RATE_LIMIT_POLICIES.loginIp),
    ).resolves.toBeUndefined();
  });
});
