import { describe, expect, it, vi, beforeEach } from "vitest";

// --- mocks ---
vi.mock("next/headers", () => ({
  cookies: () => ({
    get: () => undefined,
    set: vi.fn(),
    delete: vi.fn(),
  }),
}));

vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`NEXT_REDIRECT:${url}`);
  },
}));

const mockGetUserByEmail = vi.fn();
const mockCreateUser = vi.fn();
vi.mock("@/database/repositories", () => ({
  getUserByEmail: (...a: any[]) => mockGetUserByEmail(...a),
  createUser: (...a: any[]) => mockCreateUser(...a),
}));

const mockVerifyPassword = vi.fn();
const mockHashPassword = vi.fn();
vi.mock("@/database/lib/password", () => ({
  verifyPassword: (...a: any[]) => mockVerifyPassword(...a),
  hashPassword: (...a: any[]) => mockHashPassword(...a),
}));

const mockCreateUserSession = vi.fn();
vi.mock("@/database/lib/sessions/user-session", () => ({
  createUserSession: (...a: any[]) => mockCreateUserSession(...a),
}));

const mockCreateCheckoutSession = vi.fn();
vi.mock("@/database/lib/sessions/checkout-session", () => ({
  createCheckoutSession: (...a: any[]) => mockCreateCheckoutSession(...a),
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
    },
    success: { register: "Registration successful" },
  },
  checkout: { requiredField: "Required" },
};

vi.mock("@/database/lib/action-dictionaries", () => ({
  getCurrentActionDictionary: async () => ({
    locale: "en",
    dictionary,
  }),
}));

import loginUserAction from "@/actions/auth/login-user";
import registerUserAction from "@/actions/auth/register-user";
import { submitCheckoutDetailsAction } from "@/actions/checkout/submit-checkout-details";

beforeEach(() => {
  vi.clearAllMocks();
  mockHashPassword.mockResolvedValue("hashed-pw");
});

describe("loginUserAction", () => {
  it("rejects SQL injection in email", async () => {
    const res = await loginUserAction({ email: "admin'--", password: "x" });
    expect(res.success).toBe(false);
  });

  it("returns invalidCredentials for unknown email", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    const res = await loginUserAction({ email: "no@x.com", password: "x" });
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
    const res = await loginUserAction({ email: "a@b.com", password: "wrong" });
    expect(res).toMatchObject({ success: false, error: "Invalid credentials" });
  });

  it("returns invalidCredentials when passwordHash is null", async () => {
    mockGetUserByEmail.mockResolvedValue({
      id: 1,
      email: "a@b.com",
      passwordHash: null,
      role: "USER",
    });
    const res = await loginUserAction({ email: "a@b.com", password: "x" });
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
    const res = await loginUserAction({ email: "a@b.com", password: "secret" });
    expect(res).toMatchObject({ success: true });
    expect(mockCreateUserSession).toHaveBeenCalled();
  });

  it("returns fieldErrors on empty input", async () => {
    const res = await loginUserAction({ email: "", password: "" });
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.fieldErrors).toBeDefined();
    }
  });

  it("treats email case-insensitively", async () => {
    mockGetUserByEmail.mockResolvedValue({
      id: 1,
      email: "a@b.com",
      passwordHash: "hash",
      role: "USER",
    });
    mockVerifyPassword.mockResolvedValue(true);
    mockGetUserByEmail.mockImplementation((email: string) =>
      Promise.resolve(
        email === "a@b.com"
          ? { id: 1, email: "a@b.com", passwordHash: "hash", role: "USER" }
          : null,
      ),
    );
    const res = await loginUserAction({ email: "A@B.com", password: "secret" });
    expect(res.success).toBe(true);
  });

  it("does not crash on XSS in password", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    const res = await loginUserAction({
      email: "a@b.com",
      password: "<script>alert(1)</script>",
    });
    expect(res.success).toBe(false);
  });
});

describe("registerUserAction", () => {
  it("rejects duplicate email", async () => {
    mockGetUserByEmail.mockResolvedValue({ id: 1, email: "a@b.com" });
    const res = await registerUserAction({
      firstName: "A",
      lastName: "B",
      email: "a@b.com",
      password: "abcdefgh",
      confirmPassword: "abcdefgh",
    });
    expect(res).toMatchObject({ success: false, error: "An account with this email already exists" });
  });

  it("rejects weak password", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    const res = await registerUserAction({
      firstName: "A",
      lastName: "B",
      email: "new@x.com",
      password: "abc",
      confirmPassword: "abc",
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.fieldErrors?.password).toBeDefined();
    }
  });

  it("rejects password mismatch", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    const res = await registerUserAction({
      firstName: "A",
      lastName: "B",
      email: "new@x.com",
      password: "abcdefgh",
      confirmPassword: "ijklmnop",
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.fieldErrors?.confirmPassword).toBeDefined();
    }
  });

  it("documents that SQL-like email is accepted by schema (Prisma parameterizes queries)", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    mockCreateUser.mockResolvedValue({ id: 2 });
    const res = await registerUserAction({
      firstName: "A",
      lastName: "B",
      email: "a'--@b.com",
      password: "abcdefgh",
      confirmPassword: "abcdefgh",
    });
    expect(res.success).toBe(true);
  });

  it("rejects whitespace-only name", async () => {
    const res = await registerUserAction({
      firstName: "   ",
      lastName: "B",
      email: "new@x.com",
      password: "abcdefgh",
      confirmPassword: "abcdefgh",
    });
    expect(res.success).toBe(false);
  });

  it("succeeds for valid new user", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    mockCreateUser.mockResolvedValue({ id: 2 });
    const res = await registerUserAction({
      firstName: "A",
      lastName: "B",
      email: "new@x.com",
      password: "abcdefgh",
      confirmPassword: "abcdefgh",
    });
    expect(res).toMatchObject({ success: true });
    expect(mockCreateUser).toHaveBeenCalled();
  });

  it("lowercases email before storing", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    mockCreateUser.mockResolvedValue({ id: 2 });
    await registerUserAction({
      firstName: "A",
      lastName: "B",
      email: "New@X.com",
      password: "abcdefgh",
      confirmPassword: "abcdefgh",
    });
    const call = mockCreateUser.mock.calls[0]?.[0];
    expect(call?.email).toBe("new@x.com");
  });

  it("stores a hashed password, not plaintext", async () => {
    mockGetUserByEmail.mockResolvedValue(null);
    mockCreateUser.mockResolvedValue({ id: 2 });
    await registerUserAction({
      firstName: "A",
      lastName: "B",
      email: "new@x.com",
      password: "abcdefgh",
      confirmPassword: "abcdefgh",
    });
    const call = mockCreateUser.mock.calls[0]?.[0];
    expect(call?.passwordHash).toBe("hashed-pw");
    expect(call?.passwordHash).not.toBe("abcdefgh");
  });
});

describe("submitCheckoutDetailsAction", () => {
  it("rejects empty firstName", async () => {
    const res = await submitCheckoutDetailsAction("/checkout/payment", {
      firstName: "",
      lastName: "Doe",
      phoneNumber: "",
      specialRequests: "",
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.fieldErrors?.firstName).toBeDefined();
    }
  });

  it("succeeds and redirects for valid data", async () => {
    await expect(
      submitCheckoutDetailsAction("/checkout/payment", {
        firstName: "John",
        lastName: "Doe",
        phoneNumber: "",
        specialRequests: "",
      }),
    ).rejects.toThrow(/NEXT_REDIRECT/);
    expect(mockCreateCheckoutSession).toHaveBeenCalled();
  });

  it("blocks open redirect via searchUrl (falls back to payment page)", async () => {
    await expect(
      submitCheckoutDetailsAction("http://evil.com", {
        firstName: "John",
        lastName: "Doe",
        phoneNumber: "",
        specialRequests: "",
      }),
    ).rejects.toThrow(/NEXT_REDIRECT:\/checkout\/payment/);
  });

  it("documents that action does not verify session (no auth check)", async () => {
    await expect(
      submitCheckoutDetailsAction("/checkout/payment", {
        firstName: "John",
        lastName: "Doe",
        phoneNumber: "",
        specialRequests: "",
      }),
    ).rejects.toThrow(/NEXT_REDIRECT/);
  });
});