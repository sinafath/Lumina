
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  encodedKey,
  getCookieOptions,
  SESSION_MAX_AGE_SECONDS,
} from "@/database/lib/sessions/shared";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("shared session behavior", () => {
  it("uses non-secure cookies outside production", () => {
    vi.stubEnv("NODE_ENV", "development");

    expect(getCookieOptions().secure).toBe(false);
  });

  it("uses secure cookies in production", () => {
    vi.stubEnv("NODE_ENV", "production");

    expect(getCookieOptions().secure).toBe(true);
  });

  it("sets the expected cookie security options", () => {
    expect(getCookieOptions()).toMatchObject({
      httpOnly: true,
      sameSite: "lax",
      path: "/",
    });
  });

  it("sets cookie expiration to 24 hours", () => {
    const before = Date.now();
    const options = getCookieOptions();
    const after = Date.now();

    expect(options.expires.getTime()).toBeGreaterThanOrEqual(
      before + SESSION_MAX_AGE_SECONDS * 1000,
    );

    expect(options.expires.getTime()).toBeLessThanOrEqual(
      after + SESSION_MAX_AGE_SECONDS * 1000,
    );
  });

  it("sets session maximum age to 24 hours", () => {
    expect(SESSION_MAX_AGE_SECONDS).toBe(24 * 60 * 60);
  });

  it("encodes SESSION_SECRET as UTF-8", () => {
    const expected = new TextEncoder().encode(
      process.env.SESSION_SECRET,
    );

    expect(encodedKey).toEqual(expected);
  });
});

describe("SESSION_SECRET validation", () => {
  it("throws when SESSION_SECRET is missing", async () => {
    vi.stubEnv("SESSION_SECRET", "");

    vi.resetModules();

    try {
      await expect(
        import("@/database/lib/sessions/shared"),
      ).rejects.toThrow("SESSION_SECRET is required");
    } finally {
      vi.resetModules();
    }
  });
});
