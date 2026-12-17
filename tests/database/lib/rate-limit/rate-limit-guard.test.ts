import { beforeEach, describe, expect, it, vi } from "vitest";

const mockCheckIpRateLimit = vi.fn();

vi.mock("@/database/lib/rate-limit/rate-limit", () => ({
  checkIpRateLimit: (...args: unknown[]) =>
    mockCheckIpRateLimit(...args),
}));

import { enforceIpRateLimit } from "@/database/lib/rate-limit/rate-limit-guard";
import { RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit/policies";

describe("enforceIpRateLimit", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("throws when the rate limit is exceeded", async () => {
    mockCheckIpRateLimit.mockResolvedValue({ ok: false });

    await expect(
      enforceIpRateLimit(RATE_LIMIT_POLICIES.loginIp),
    ).rejects.toThrow("Too many requests");

    expect(mockCheckIpRateLimit).toHaveBeenCalledOnce();
    expect(mockCheckIpRateLimit).toHaveBeenCalledWith(
      RATE_LIMIT_POLICIES.loginIp,
    );
  });

  it("does not throw when the rate limit is available", async () => {
    mockCheckIpRateLimit.mockResolvedValue({ ok: true });

    await expect(
      enforceIpRateLimit(RATE_LIMIT_POLICIES.loginIp),
    ).resolves.toBeUndefined();

    expect(mockCheckIpRateLimit).toHaveBeenCalledOnce();
    expect(mockCheckIpRateLimit).toHaveBeenCalledWith(
      RATE_LIMIT_POLICIES.loginIp,
    );
  });

  it("propagates errors from the rate limit implementation", async () => {
    mockCheckIpRateLimit.mockRejectedValue(
      new Error("Redis unavailable"),
    );

    await expect(
      enforceIpRateLimit(RATE_LIMIT_POLICIES.loginIp),
    ).rejects.toThrow("Redis unavailable");
  });
});