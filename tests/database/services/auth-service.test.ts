import { describe, expect, it, vi, beforeEach } from "vitest";

const mockGetUserByEmail = vi.fn();
vi.mock("@/database/repositories", () => ({
  getUserByEmail: (...args: unknown[]) => mockGetUserByEmail(...args),
}));

const mockCheckIpRateLimit = vi.fn().mockResolvedValue({ ok: true });
const mockCheckRateLimit = vi.fn().mockResolvedValue({ ok: true });
vi.mock("@/database/lib/rate-limit/rate-limit", () => ({
  checkIpRateLimit: (...args: unknown[]) => mockCheckIpRateLimit(...args),
  checkRateLimit: (...args: unknown[]) => mockCheckRateLimit(...args),
}));

const mockVerifyPassword = vi.fn().mockResolvedValue(true);
const mockHashPassword = vi.fn().mockResolvedValue("hashed-pw");
vi.mock("@/database/lib/password", () => ({
  verifyPassword: (...args: unknown[]) => mockVerifyPassword(...args),
  hashPassword: (...args: unknown[]) => mockHashPassword(...args),
}));

const mockCreateUserSession = vi.fn().mockResolvedValue(undefined);
vi.mock("@/database/lib/sessions/user-session", () => ({
  createUserSession: (...args: unknown[]) => mockCreateUserSession(...args),
}));

const mockCreateUser = vi.fn().mockResolvedValue({ id: 1 });
vi.mock("@/database/services/user-service", () => ({
  createUser: (...args: unknown[]) => mockCreateUser(...args),
}));

import { loginUser, registerUser } from "@/database/services/auth-service";

const messages = {
  invalidInput: "Invalid input",
  invalidCredentials: "Invalid credentials",
  emailTaken: "Email already taken",
  passwordMin: "Password too short",
  passwordsDoNotMatch: "Passwords do not match",
  nameRequired: "Name required",
  emailRequired: "Email required",
  invalidEmail: "Invalid email",
  passwordRequired: "Password required",
  tooManyAttempts: "Too many attempts",
};

beforeEach(() => {
  vi.clearAllMocks();
  mockCheckIpRateLimit.mockResolvedValue({ ok: true });
  mockCheckRateLimit.mockResolvedValue({ ok: true });
  mockVerifyPassword.mockResolvedValue(true);
  mockHashPassword.mockResolvedValue("hashed-pw");
  mockCreateUserSession.mockResolvedValue(undefined);
  mockCreateUser.mockResolvedValue({ id: 1 });
  mockGetUserByEmail.mockResolvedValue(null);
});

describe("auth-service vulnerability 1: loginUser user enumeration via timing", () => {
  it("performs password verification even when the user does not exist", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    await loginUser({ email: "missing@example.com", password: "secret123" }, messages);
    expect(mockVerifyPassword).toHaveBeenCalled();
  });
});

describe("auth-service vulnerability 2: registerUser email enumeration via emailTaken", () => {
  it("does not reveal that an email is already registered", async () => {
    mockGetUserByEmail.mockResolvedValue({ id: 1, email: "taken@example.com" });
    const result = await registerUser(
      {
        firstName: "John",
        lastName: "Doe",
        email: "taken@example.com",
        password: "password123",
        confirmPassword: "password123",
      },
      messages,
    );
    expect(result.success).toBe(true);
  });
});

describe("auth-service vulnerability 3: registerUser weak password acceptance", () => {
  it("rejects a weak password", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    const result = await registerUser(
      {
        firstName: "John",
        lastName: "Doe",
        email: "new@example.com",
        password: "password",
        confirmPassword: "password",
      },
      messages,
    );
    expect(result.success).toBe(false);
  });
});

describe("auth-service vulnerability 4: missing account lockout beyond rate limits", () => {
  it("rejects login after repeated failed attempts even within rate limits", async () => {
    mockGetUserByEmail.mockResolvedValue({ id: 1, email: "user@example.com", passwordHash: "hash", role: "USER" });
    mockVerifyPassword.mockResolvedValue(false);
    for (let i = 0; i < 3; i++) {
      await loginUser({ email: "user@example.com", password: "wrong" }, messages);
    }
    mockVerifyPassword.mockResolvedValue(true);
    const result = await loginUser({ email: "user@example.com", password: "correct" }, messages);
    expect(result.success).toBe(false);
  });
});

// --- happy paths and normal rules ---

describe("auth-service: loginUser", () => {
  it("succeeds with valid credentials", async () => {
    mockGetUserByEmail.mockResolvedValue({ id: 1, email: "user@example.com", passwordHash: "hash", role: "USER" });
    mockVerifyPassword.mockResolvedValue(true);
    const result = await loginUser({ email: "user@example.com", password: "secret" }, messages);
    expect(result.success).toBe(true);
    expect(mockCreateUserSession).toHaveBeenCalledWith({ userId: "1", email: "user@example.com", role: "USER" });
  });

  it("fails with invalid credentials when password is wrong", async () => {
    mockGetUserByEmail.mockResolvedValue({ id: 1, email: "user@example.com", passwordHash: "hash", role: "USER" });
    mockVerifyPassword.mockResolvedValue(false);
    const result = await loginUser({ email: "user@example.com", password: "wrong" }, messages);
    expect(result.success).toBe(false);
    expect((result as { error?: string }).error).toBe(messages.invalidCredentials);
  });

  it("fails with invalid credentials when user is missing", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    const result = await loginUser({ email: "missing@example.com", password: "secret" }, messages);
    expect(result.success).toBe(false);
    expect((result as { error?: string }).error).toBe(messages.invalidCredentials);
  });

  it("fails when rate limit is exceeded", async () => {
    mockCheckIpRateLimit.mockResolvedValue({ ok: false });
    const result = await loginUser({ email: "user@example.com", password: "secret" }, messages);
    expect(result.success).toBe(false);
    expect((result as { error?: string }).error).toBe(messages.tooManyAttempts);
  });

  it("lowercases email before lookup", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    await loginUser({ email: "User@Example.com", password: "secret" }, messages);
    expect(mockGetUserByEmail).toHaveBeenCalledWith("user@example.com");
  });
});

describe("auth-service: registerUser", () => {
  it("succeeds with valid input", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    const result = await registerUser(
      { firstName: "John", lastName: "Doe", email: "new@example.com", password: "password123", confirmPassword: "password123" },
      messages,
    );
    expect(result.success).toBe(true);
    expect(mockHashPassword).toHaveBeenCalledWith("password123");
    expect(mockCreateUser).toHaveBeenCalled();
  });

  it("fails when email is already registered", async () => {
    mockGetUserByEmail.mockResolvedValue({ id: 1, email: "taken@example.com" });
    const result = await registerUser(
      { firstName: "John", lastName: "Doe", email: "taken@example.com", password: "password123", confirmPassword: "password123" },
      messages,
    );
    expect(result.success).toBe(false);
    expect((result as { error?: string }).error).toBe(messages.emailTaken);
  });

  it("fails with weak password", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    const result = await registerUser(
      { firstName: "John", lastName: "Doe", email: "new@example.com", password: "password", confirmPassword: "password" },
      messages,
    );
    expect(result.success).toBe(false);
  });

  it("fails when rate limit is exceeded", async () => {
    mockCheckRateLimit.mockResolvedValue({ ok: false });
    const result = await registerUser(
      { firstName: "John", lastName: "Doe", email: "new@example.com", password: "password123", confirmPassword: "password123" },
      messages,
    );
    expect(result.success).toBe(false);
    expect((result as { error?: string }).error).toBe(messages.tooManyAttempts);
  });

  it("fails with invalid input", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    const result = await registerUser(
      { firstName: "", lastName: "Doe", email: "not-an-email", password: "password123", confirmPassword: "password123" },
      messages,
    );
    expect(result.success).toBe(false);
    expect((result as { error?: string }).error).toBe(messages.nameRequired);
  });
});