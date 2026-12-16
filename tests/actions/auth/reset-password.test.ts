import { describe, expect, it, vi, beforeEach } from "vitest";

vi.mock("next/headers", () => ({
  cookies: () => ({ get: () => undefined, set: vi.fn(), delete: vi.fn() }),
}));

vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`NEXT_REDIRECT:${url}`);
  },
}));

const mockCheckIpRateLimit = vi.fn().mockResolvedValue({ ok: true });
const mockCheckRateLimit = vi.fn().mockResolvedValue({ ok: true });
vi.mock("@/database/lib/rate-limit/rate-limit", () => ({
  checkIpRateLimit: (...args: Parameters<typeof mockCheckIpRateLimit>) => mockCheckIpRateLimit(...args),
  checkRateLimit: (...args: Parameters<typeof mockCheckRateLimit>) => mockCheckRateLimit(...args),
}));

const mockCreatePasswordResetToken = vi.fn().mockResolvedValue("reset-token-123");
const mockVerifyPasswordResetToken = vi.fn();
vi.mock("@/database/lib/sessions/password-reset-token", () => ({
  createPasswordResetToken: (...args: Parameters<typeof mockCreatePasswordResetToken>) => mockCreatePasswordResetToken(...args),
  verifyPasswordResetToken: (...args: Parameters<typeof mockVerifyPasswordResetToken>) => mockVerifyPasswordResetToken(...args),
}));

const mockHashPassword = vi.fn().mockResolvedValue("hashed-pw");
vi.mock("@/database/lib/password", () => ({
  hashPassword: (...args: Parameters<typeof mockHashPassword>) => mockHashPassword(...args),
}));

const mockSendPasswordResetEmail = vi.fn().mockResolvedValue({ success: true });
vi.mock("@/database/lib/email", () => ({
  sendPasswordResetEmail: (...args: Parameters<typeof mockSendPasswordResetEmail>) => mockSendPasswordResetEmail(...args),
}));

const dictionary = {
  auth: {
    error: {
      emailRequired: "Email is required",
      invalidEmail: "Invalid email",
      sendResetEmailFailed: "Failed to send reset email",
      invalidOrExpiredToken: "Invalid or expired token",
      missingResetToken: "Missing reset token",
      passwordMin: "Password must be at least 8 characters long",
      passwordsDoNotMatch: "Passwords do not match",
      tooManyAttempts: "Too many attempts. Please try again later.",
    },
    success: { resetEmailSent: "Reset email sent" },
  },
  common: { tooManyAttempts: "Too many attempts. Please try again later." },
};

vi.mock("@/database/lib/action-dictionaries", () => ({
  getCurrentActionDictionary: async () => ({ locale: "en", dictionary }),
}));

import {
  requestPasswordResetAction,
  resetPasswordAction,
} from "@/actions/auth/reset-password";

beforeEach(() => {
  vi.clearAllMocks();
  mockCheckIpRateLimit.mockResolvedValue({ ok: true });
  mockCheckRateLimit.mockResolvedValue({ ok: true });
  mockCreatePasswordResetToken.mockResolvedValue("reset-token-123");
  mockVerifyPasswordResetToken.mockResolvedValue({ userId: "usr_123456", email: "a@b.com" });
  mockHashPassword.mockResolvedValue("hashed-pw");
  mockSendPasswordResetEmail.mockResolvedValue({ success: true });
});

describe("requestPasswordResetAction", () => {
  it("returns tooManyAttempts when IP rate limited", async () => {
    mockCheckIpRateLimit.mockResolvedValue({ ok: false });
    const fd = new FormData();
    fd.set("email", "a@b.com");
    const res = await requestPasswordResetAction(fd);
    expect(res).toMatchObject({ error: "Too many attempts. Please try again later." });
  });

  it("returns invalid email for bad input", async () => {
    const fd = new FormData();
    fd.set("email", "not-an-email");
    const res = await requestPasswordResetAction(fd);
    expect(res).toMatchObject({ error: "Invalid email" });
  });

  it("returns tooManyAttempts when email rate limited", async () => {
    mockCheckRateLimit.mockResolvedValue({ ok: false });
    const fd = new FormData();
    fd.set("email", "a@b.com");
    const res = await requestPasswordResetAction(fd);
    expect(res).toMatchObject({ error: "Too many attempts. Please try again later." });
  });

  it("returns sendResetEmailFailed when email send fails", async () => {
    mockSendPasswordResetEmail.mockResolvedValue({ success: false });
    const fd = new FormData();
    fd.set("email", "a@b.com");
    const res = await requestPasswordResetAction(fd);
    expect(res).toMatchObject({ error: "Failed to send reset email" });
  });

  it("succeeds and sends email with token", async () => {
    const fd = new FormData();
    fd.set("email", "A@B.com");
    const res = await requestPasswordResetAction(fd);
    expect(res).toMatchObject({ success: true });
    expect(mockCreatePasswordResetToken).toHaveBeenCalled();
    expect(mockSendPasswordResetEmail).toHaveBeenCalled();
  });
});

describe("resetPasswordAction", () => {
  it("returns tooManyAttempts when IP rate limited", async () => {
    mockCheckIpRateLimit.mockResolvedValue({ ok: false });
    const fd = new FormData();
    fd.set("token", "t");
    fd.set("password", "abcdefgh");
    fd.set("confirmPassword", "abcdefgh");
    const res = await resetPasswordAction(fd);
    expect(res).toMatchObject({ error: "Too many attempts. Please try again later." });
  });

  it("returns invalid input for bad data", async () => {
    const fd = new FormData();
    fd.set("token", "");
    fd.set("password", "short");
    fd.set("confirmPassword", "short");
    const res = await resetPasswordAction(fd);
    expect(res).toBeDefined();
    expect((res as { error?: string }).error).toBeDefined();
  });

  it("returns tooManyAttempts when token rate limited", async () => {
    mockCheckRateLimit.mockResolvedValue({ ok: false });
    const fd = new FormData();
    fd.set("token", "t");
    fd.set("password", "abcdefgh");
    fd.set("confirmPassword", "abcdefgh");
    const res = await resetPasswordAction(fd);
    expect(res).toMatchObject({ error: "Too many attempts. Please try again later." });
  });

  it("returns invalidOrExpiredToken for bad token", async () => {
    mockVerifyPasswordResetToken.mockResolvedValue(null);
    const fd = new FormData();
    fd.set("token", "bad");
    fd.set("password", "abcdefgh");
    fd.set("confirmPassword", "abcdefgh");
    const res = await resetPasswordAction(fd);
    expect(res).toMatchObject({ error: "Invalid or expired token" });
  });

  it("redirects on success", async () => {
    const fd = new FormData();
    fd.set("token", "good");
    fd.set("password", "abcdefgh");
    fd.set("confirmPassword", "abcdefgh");
    await expect(resetPasswordAction(fd)).rejects.toThrow(/NEXT_REDIRECT:\/login/);
    expect(mockHashPassword).toHaveBeenCalledWith("abcdefgh");
  });

  it("rejects password mismatch", async () => {
    const fd = new FormData();
    fd.set("token", "good");
    fd.set("password", "abcdefgh");
    fd.set("confirmPassword", "ijklmnop");
    const res = await resetPasswordAction(fd);
    expect(res).toBeDefined();
    expect((res as { error?: string }).error).toBeDefined();
  });
});
