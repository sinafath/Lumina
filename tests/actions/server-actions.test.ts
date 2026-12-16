import { describe, expect, it, vi, beforeEach } from "vitest";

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

const mockLoginUser = vi.fn();
const mockRegisterUser = vi.fn();
const mockSubmitCheckoutDetails = vi.fn();
vi.mock("@/database/services", () => ({
  loginUser: (...args: Parameters<typeof mockLoginUser>) => mockLoginUser(...args),
  registerUser: (...args: Parameters<typeof mockRegisterUser>) => mockRegisterUser(...args),
  submitCheckoutDetails: (...args: Parameters<typeof mockSubmitCheckoutDetails>) => mockSubmitCheckoutDetails(...args),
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
  common: { tooManyAttempts: "Too many attempts. Please try again later." },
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
});

describe("loginUserAction", () => {
  it("delegates to loginUser and returns its result", async () => {
    mockLoginUser.mockResolvedValue({ success: true });
    const res = await loginUserAction({ email: "a@b.com", password: "secret" });
    expect(res).toMatchObject({ success: true });
    expect(mockLoginUser).toHaveBeenCalledWith(
      { email: "a@b.com", password: "secret" },
      dictionary.auth.error,
    );
  });

  it("propagates failure results", async () => {
    mockLoginUser.mockResolvedValue({
      success: false,
      error: "Invalid credentials",
    });
    const res = await loginUserAction({ email: "a@b.com", password: "wrong" });
    expect(res).toMatchObject({ success: false, error: "Invalid credentials" });
  });
});

describe("registerUserAction", () => {
  it("delegates to registerUser and returns its result", async () => {
    mockRegisterUser.mockResolvedValue({ success: true });
    const res = await registerUserAction({
      firstName: "A",
      lastName: "B",
      email: "new@x.com",
      password: "abcdefgh",
      confirmPassword: "abcdefgh",
    });
    expect(res).toMatchObject({ success: true });
    expect(mockRegisterUser).toHaveBeenCalled();
  });

  it("propagates failure results", async () => {
    mockRegisterUser.mockResolvedValue({
      success: false,
      error: "An account with this email already exists",
    });
    const res = await registerUserAction({
      firstName: "A",
      lastName: "B",
      email: "a@b.com",
      password: "abcdefgh",
      confirmPassword: "abcdefgh",
    });
    expect(res).toMatchObject({ success: false });
  });
});

describe("submitCheckoutDetailsAction", () => {
  it("returns service result on failure without redirect", async () => {
    mockSubmitCheckoutDetails.mockResolvedValue({
      success: false,
      error: "Required",
      fieldErrors: { firstName: ["Required"] },
    });
    const res = await submitCheckoutDetailsAction("/checkout/payment", {
      firstName: "",
      lastName: "Doe",
      phoneNumber: "",
      specialRequests: "",
    });
    expect(res.success).toBe(false);
  });

  it("redirects for valid data", async () => {
    mockSubmitCheckoutDetails.mockResolvedValue({ success: true });
    await expect(
      submitCheckoutDetailsAction("/checkout/payment", {
        firstName: "John",
        lastName: "Doe",
        phoneNumber: "",
        specialRequests: "",
      }),
    ).rejects.toThrow(/NEXT_REDIRECT/);
  });

  it("blocks open redirect via searchUrl", async () => {
    mockSubmitCheckoutDetails.mockResolvedValue({ success: true });
    await expect(
      submitCheckoutDetailsAction("http://evil.com", {
        firstName: "John",
        lastName: "Doe",
        phoneNumber: "",
        specialRequests: "",
      }),
    ).rejects.toThrow(/NEXT_REDIRECT:\/checkout\/payment/);
  });
});