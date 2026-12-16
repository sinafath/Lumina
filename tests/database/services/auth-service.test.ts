import { describe, expect, it, vi, beforeEach } from "vitest";

vi.mock("next/headers", () => ({
  cookies: () => ({
    get: () => undefined,
    set: vi.fn(),
    delete: vi.fn(),
  }),
}));

const mockGetUserByEmail = vi.fn();
const mockCreateUser = vi.fn();
vi.mock("@/database/repositories", () => ({
  getUserByEmail: (...args: Parameters<typeof mockGetUserByEmail>) => mockGetUserByEmail(...args),
  createUser: (...args: Parameters<typeof mockCreateUser>) => mockCreateUser(...args),
}));

const mockVerifyPassword = vi.fn();
const mockHashPassword = vi.fn();
vi.mock("@/database/lib/password", () => ({
  verifyPassword: (...args: Parameters<typeof mockVerifyPassword>) => mockVerifyPassword(...args),
  hashPassword: (...args: Parameters<typeof mockHashPassword>) => mockHashPassword(...args),
}));

const mockCreateUserSession = vi.fn();
vi.mock("@/database/lib/sessions/user-session", () => ({
  createUserSession: (...args: Parameters<typeof mockCreateUserSession>) => mockCreateUserSession(...args),
}));

const mockCheckRateLimit = vi.fn(() => ({ ok: true }));
vi.mock("@/database/lib/rate-limit", () => ({
  checkRateLimit: () => mockCheckRateLimit(),
  checkIpRateLimit: () => Promise.resolve({ ok: true }),
}));

const dictionary = {
  auth: {
    error: {
      invalidInput: "Invalid input data",
      invalidCredentials: "Invalid credentials",
      emailTaken: "An account with this email already exists",
      passwordMin: "Password must be at least 8 characters long",
      passwordsDoNotMatch: "Passwords do not match",
      nameRequired: "Name is required",
      emailRequired: "Email is required",
      invalidEmail: "Invalid email format",
      passwordRequired: "Password is required",
      tooManyAttempts: "Too many attempts. Please try again later.",
    },
  },
};
const error = dictionary.auth.error;

import { loginUser, registerUser } from "@/database/services/auth-service";

beforeEach(() => {
  vi.clearAllMocks();
  mockHashPassword.mockResolvedValue("hashed-pw");
  mockCheckRateLimit.mockReturnValue({ ok: true });
});

describe("loginUser", () => {
  it("rejects SQL injection in email", async () => {
    const res = await loginUser({ email: "admin'--", password: "x" }, error);
    expect(res.success).toBe(false);
  });

  it("returns invalidCredentials for unknown email", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    const res = await loginUser({ email: "no@x.com", password: "x" }, error);
    expect(res).toMatchObject({ success: false, error: "Invalid credentials" });
  });

  it("returns invalidCredentials for wrong password", async () => {
    mockGetUserByEmail.mockResolvedValue({
      id: 1,
      email: "a@b.com",
      passwordHash: "hash",
      role: "USER",
    });
    mockVerifyPassword.mockResolvedValue(false);
    const res = await loginUser({ email: "a@b.com", password: "wrong" }, error);
    expect(res).toMatchObject({ success: false, error: "Invalid credentials" });
  });

  it("returns invalidCredentials when passwordHash is null", async () => {
    mockGetUserByEmail.mockResolvedValue({
      id: 1,
      email: "a@b.com",
      passwordHash: null,
      role: "USER",
    });
    const res = await loginUser({ email: "a@b.com", password: "x" }, error);
    expect(res).toMatchObject({ success: false, error: "Invalid credentials" });
  });

  it("succeeds with correct credentials", async () => {
    mockGetUserByEmail.mockResolvedValue({
      id: 1,
      email: "a@b.com",
      passwordHash: "hash",
      role: "USER",
    });
    mockVerifyPassword.mockResolvedValue(true);
    const res = await loginUser({ email: "a@b.com", password: "secret" }, error);
    expect(res).toMatchObject({ success: true });
    expect(mockCreateUserSession).toHaveBeenCalled();
  });

  it("returns fieldErrors on empty input", async () => {
    const res = await loginUser({ email: "", password: "" }, error);
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.fieldErrors).toBeDefined();
    }
  });

  it("treats email case-insensitively", async () => {
    mockGetUserByEmail.mockImplementation((email: string) =>
      Promise.resolve(
        email === "a@b.com"
          ? { id: 1, email: "a@b.com", passwordHash: "hash", role: "USER" }
          : null,
      ),
    );
    mockVerifyPassword.mockResolvedValue(true);
    const res = await loginUser({ email: "A@B.com", password: "secret" }, error);
    expect(res.success).toBe(true);
  });

  it("does not crash on XSS in password", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    const res = await loginUser(
      { email: "a@b.com", password: "<script>alert(1)</script>" },
      error,
    );
    expect(res.success).toBe(false);
  });
});

describe("registerUser", () => {
  it("rejects duplicate email", async () => {
    mockGetUserByEmail.mockResolvedValue({ id: 1, email: "a@b.com" });
    const res = await registerUser(
      {
        firstName: "A",
        lastName: "B",
        email: "a@b.com",
        password: "abcdefgh",
        confirmPassword: "abcdefgh",
      },
      error,
    );
    expect(res).toMatchObject({
      success: false,
      error: "An account with this email already exists",
    });
  });

  it("rejects weak password", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    const res = await registerUser(
      {
        firstName: "A",
        lastName: "B",
        email: "new@x.com",
        password: "abc",
        confirmPassword: "abc",
      },
      error,
    );
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.fieldErrors?.password).toBeDefined();
    }
  });

  it("rejects password mismatch", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    const res = await registerUser(
      {
        firstName: "A",
        lastName: "B",
        email: "new@x.com",
        password: "abcdefgh",
        confirmPassword: "ijklmnop",
      },
      error,
    );
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.fieldErrors?.confirmPassword).toBeDefined();
    }
  });

  it("documents that SQL-like email is accepted by schema (Prisma parameterizes queries)", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    mockCreateUser.mockResolvedValue({ id: 2 });
    const res = await registerUser(
      {
        firstName: "A",
        lastName: "B",
        email: "a'--@b.com",
        password: "abcdefgh",
        confirmPassword: "abcdefgh",
      },
      error,
    );
    expect(res.success).toBe(true);
  });

  it("rejects whitespace-only name", async () => {
    const res = await registerUser(
      {
        firstName: "   ",
        lastName: "B",
        email: "new@x.com",
        password: "abcdefgh",
        confirmPassword: "abcdefgh",
      },
      error,
    );
    expect(res.success).toBe(false);
  });

  it("succeeds for valid new user", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    mockCreateUser.mockResolvedValue({ id: 2 });
    const res = await registerUser(
      {
        firstName: "A",
        lastName: "B",
        email: "new@x.com",
        password: "abcdefgh",
        confirmPassword: "abcdefgh",
      },
      error,
    );
    expect(res).toMatchObject({ success: true });
    expect(mockCreateUser).toHaveBeenCalled();
  });

  it("lowercases email before storing", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    mockCreateUser.mockResolvedValue({ id: 2 });
    await registerUser(
      {
        firstName: "A",
        lastName: "B",
        email: "New@X.com",
        password: "abcdefgh",
        confirmPassword: "abcdefgh",
      },
      error,
    );
    const call = mockCreateUser.mock.calls[0]?.[0];
    expect(call?.email).toBe("new@x.com");
  });

  it("stores a hashed password, not plaintext", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    mockCreateUser.mockResolvedValue({ id: 2 });
    await registerUser(
      {
        firstName: "A",
        lastName: "B",
        email: "new@x.com",
        password: "abcdefgh",
        confirmPassword: "abcdefgh",
      },
      error,
    );
    const call = mockCreateUser.mock.calls[0]?.[0];
    expect(call?.passwordHash).toBe("hashed-pw");
    expect(call?.passwordHash).not.toBe("abcdefgh");
  });
});