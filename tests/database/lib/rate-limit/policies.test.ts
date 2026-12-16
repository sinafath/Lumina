import { describe, expect, it } from "vitest";

import { RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit/policies";

describe("RATE_LIMIT_POLICIES", () => {
  it("contains login and register policies", () => {
    expect(RATE_LIMIT_POLICIES.loginIp).toBeDefined();
    expect(RATE_LIMIT_POLICIES.loginEmail).toBeDefined();
    expect(RATE_LIMIT_POLICIES.registerEmail).toBeDefined();
  });

  it("each policy has scope, limit, windowMs", () => {
    for (const p of Object.values(RATE_LIMIT_POLICIES)) {
      expect(typeof p.scope).toBe("string");
      expect(typeof p.limit).toBe("number");
      expect(typeof p.windowMs).toBe("number");
      expect(p.limit).toBeGreaterThan(0);
      expect(p.windowMs).toBeGreaterThan(0);
    }
  });

  it("reset policies exist", () => {
    expect(RATE_LIMIT_POLICIES.resetRequestIp).toBeDefined();
    expect(RATE_LIMIT_POLICIES.resetToken).toBeDefined();
  });
});
