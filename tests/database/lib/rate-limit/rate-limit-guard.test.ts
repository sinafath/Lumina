import { describe, expect, it, vi } from "vitest";

const mockCheckIpRateLimit = vi.fn();
vi.mock("@/database/lib/rate-limit/rate-limit", () => ({
  checkIpRateLimit: (...args: Parameters<typeof mockCheckIpRateLimit>) => mockCheckIpRateLimit(...args),
}));

import { enforceIpRateLimit } from "@/database/lib/rate-limit/rate-limit-guard";

describe("enforceIpRateLimit", () => {
  it("resolves when allowed", async () => {
    mockCheckIpRateLimit.mockResolvedValue({ ok: true });
    await expect(enforceIpRateLimit({ scope: "x", limit: 1, windowMs: 1000 })).resolves.toBeUndefined();
  });

  it("throws when blocked", async () => {
    mockCheckIpRateLimit.mockResolvedValue({ ok: false, retryAfter: 5 });
    await expect(enforceIpRateLimit({ scope: "x", limit: 1, windowMs: 1000 })).rejects.toThrow(
      /Too many requests/,
    );
  });
});
