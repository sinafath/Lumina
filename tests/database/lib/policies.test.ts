import { describe, expect, it } from "vitest";

import { RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit/policies";

describe("rate limit policies behavior", () => {
  it("defines a non-empty scope and positive limits for every policy", () => {
    for (const policy of Object.values(RATE_LIMIT_POLICIES)) {
      expect(policy.scope).toBeTruthy();
      expect(policy.limit).toBeGreaterThan(0);
      expect(policy.windowMs).toBeGreaterThan(0);
    }
  });

  it("makes login email stricter than login IP", () => {
    expect(RATE_LIMIT_POLICIES.loginEmail.limit).toBeLessThan(
      RATE_LIMIT_POLICIES.loginIp.limit,
    );
  });
});
