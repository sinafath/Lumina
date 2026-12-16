import { describe, expect, it, vi, beforeEach } from "vitest";

import { getCookieOptions } from "@/database/lib/sessions/shared";

describe("shared session behavior", () => {
  it("uses non-secure cookies outside production", () => {
    expect(getCookieOptions().secure).toBe(false);
  });

  it("uses secure cookies in production", () => {
    const originalNodeEnv = process.env.NODE_ENV;
    (process.env as { NODE_ENV?: string }).NODE_ENV = "production";
    try {
      expect(getCookieOptions().secure).toBe(true);
    } finally {
      (process.env as { NODE_ENV?: string }).NODE_ENV = originalNodeEnv;
    }
  });
});

describe("shared missing SESSION_SECRET", () => {
  it("throws when SESSION_SECRET is missing", async () => {
    const original = process.env.SESSION_SECRET;
    delete process.env.SESSION_SECRET;
    vi.resetModules();
    try {
      await expect(import("@/database/lib/sessions/shared")).rejects.toThrow();
    } finally {
      if (original !== undefined) process.env.SESSION_SECRET = original;
    }
  });
});
