import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { z } from "zod";

import { hashPassword, verifyPassword } from "@/database/lib/password";

const mockSendMail = vi.hoisted(() => vi.fn().mockResolvedValue({ messageId: "id" }));
vi.mock("nodemailer", () => ({
  default: { createTransport: () => ({ sendMail: mockSendMail }) },
}));
import { sendPasswordResetEmail } from "@/database/lib/email";

const mockCookies = vi.hoisted(() => vi.fn());
vi.mock("next/headers", () => ({ cookies: (...args: unknown[]) => mockCookies(...args) }));
const mockJwtVerify = vi.hoisted(() => vi.fn());
vi.mock("jose", () => ({
  SignJWT: class {},
  jwtVerify: (...args: unknown[]) => mockJwtVerify(...args),
}));
import {
  verifyUserSession,
  requireAuth,
} from "@/database/lib/sessions/user-session";

// --- rate limit core (mock redis + rate limiter) ---
vi.mock("@/database/lib/redis/redis-client", () => ({
  getRedisClient: vi.fn().mockResolvedValue(null),
}));
vi.mock("rate-limiter-flexible", () => ({
  RateLimiterMemory: class {
    async consume() {
      throw new Error("boom");
    }
  },
  RateLimiterRedis: class {
    async consume() {
      throw new Error("boom");
    }
  },
}));
import {
  getClientIpFromHeaders,
  checkRateLimit,
} from "@/database/lib/rate-limit/rate-limit-core";
import { checkIpRateLimit } from "@/database/lib/rate-limit/rate-limit";
import { RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit/policies";

import searchParamsToValues from "@/database/lib/searchParamsToValues";

beforeEach(() => {
  vi.clearAllMocks();
  mockSendMail.mockResolvedValue({ messageId: "id" });
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("lib vulnerability: password empty/large input", () => {
  it("rejects an empty password", async () => {
    await expect(hashPassword("")).rejects.toThrow();
  });

  it("rejects a very large password", async () => {
    await expect(hashPassword("a".repeat(100000))).rejects.toThrow();
  });

  it("returns false for a malformed hash instead of throwing", async () => {
    await expect(verifyPassword("not-a-hash", "password")).resolves.toBe(false);
  });
});

describe("lib vulnerability: email HTML injection", () => {
  it("does not return success for an invalid email", async () => {
    const result = await sendPasswordResetEmail({
      to: "not-an-email",
      resetLink: "https://example.com/reset",
    });
    expect(result.success).toBe(false);
  });

  it("escapes HTML in the reset link", async () => {
    await sendPasswordResetEmail({
      to: "a@b.com",
      resetLink: "https://x/<script>alert(1)</script>",
    });
    const html = mockSendMail.mock.calls[0]?.[0]?.html as string;
    expect(html).not.toContain("<script>");
  });
});

describe("lib vulnerability: shared missing SESSION_SECRET", () => {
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

describe("lib vulnerability: user-session role validation", () => {
  it("rejects an unknown role", async () => {
    mockCookies.mockResolvedValue({ get: () => ({ value: "token" }) });
    mockJwtVerify.mockResolvedValue({
      payload: { userId: "1", email: "a@b.com", role: "SUPERADMIN" },
    });
    const result = await verifyUserSession();
    expect(result).toBeNull();
  });

  it("throws Unauthorized when there is no session", async () => {
    mockCookies.mockResolvedValue({ get: () => undefined });
    await expect(requireAuth()).rejects.toThrow("Unauthorized");
  });
});

describe("lib vulnerability: getClientIpFromHeaders spoofing", () => {
  it("does not trust x-forwarded-for", () => {
    const headers = {
      get: (name: string) =>
        name === "x-forwarded-for" ? "1.2.3.4" : null,
    };
    expect(getClientIpFromHeaders(headers as never)).not.toBe("1.2.3.4");
  });
});

describe("lib vulnerability: checkRateLimit fail-open", () => {
  it("does not return ok when the limiter throws", async () => {
    const originalNodeEnv = process.env.NODE_ENV;
    const originalVitest = process.env.VITEST;
    process.env.NODE_ENV = "development";
    delete process.env.VITEST;
    try {
      const result = await checkRateLimit("key", 5, 1000);
      expect(result.ok).toBe(false);
    } finally {
      process.env.NODE_ENV = originalNodeEnv;
      if (originalVitest !== undefined) process.env.VITEST = originalVitest;
    }
  });
});

describe("lib vulnerability: checkIpRateLimit test-mode bypass", () => {
  it("does not bypass limits in test mode", async () => {
    const result = await checkIpRateLimit(RATE_LIMIT_POLICIES.loginIp);
    expect(result.ok).toBe(false);
  });
});

describe("lib vulnerability: searchParamsToValues fallback", () => {
  it("throws on invalid input instead of returning {}", () => {
    const schema = z.object({ page: z.number() });
    expect(() => searchParamsToValues({ page: "abc" } as never, schema)).toThrow();
  });
});

describe("lib vulnerability: storage missing env", () => {
  it("throws when storage env is missing", async () => {
    const original = process.env.S3_ACCESS_KEY_ID;
    delete process.env.S3_ACCESS_KEY_ID;
    vi.resetModules();
    try {
      await expect(import("@/database/lib/storage")).rejects.toThrow();
    } finally {
      if (original !== undefined) process.env.S3_ACCESS_KEY_ID = original;
    }
  });
});

describe("lib vulnerability: google missing env", () => {
  it("throws when google env is missing", async () => {
    const original = process.env.GOOGLE_CLIENT_ID;
    delete process.env.GOOGLE_CLIENT_ID;
    vi.resetModules();
    try {
      await expect(import("@/database/lib/google")).rejects.toThrow();
    } finally {
      if (original !== undefined) process.env.GOOGLE_CLIENT_ID = original;
    }
  });
});