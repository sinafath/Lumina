import { describe, expect, it, vi, beforeEach } from "vitest";

import { getCookieOptions } from "@/database/lib/sessions/shared";

describe("shared session behavior", () => {
  it("uses non-secure cookies outside production", () => {
    expect(getCookieOptions().secure).toBe(false);
  });

  it("uses secure cookies in production", () => {
    const originalNodeEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = "production";
    try {
      expect(getCookieOptions().secure).toBe(true);
    } finally {
      process.env.NODE_ENV = originalNodeEnv;
    }
  });
});
