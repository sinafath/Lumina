import { describe, expect, it, vi, beforeEach } from "vitest";

const cookieValues = new Map<string, string>();
const mockCookies = vi.fn(async () => ({
  get: (name: string) =>
    cookieValues.has(name) ? { value: cookieValues.get(name)! } : undefined,
  set: (name: string, value: string) => {
    cookieValues.set(name, value);
  },
  delete: (name: string) => {
    cookieValues.delete(name);
  },
}));
vi.mock("next/headers", () => ({
  cookies: () => mockCookies(),
}));

import {
  createUserSession,
  verifyUserSession,
  requireAuth,
  deleteUserSession,
} from "@/database/lib/sessions/user-session";
import {
  createCheckoutSession,
  verifyCheckoutSession,
  deleteCheckoutSession,
} from "@/database/lib/sessions/checkout-session";
import {
  createPasswordResetToken,
  verifyPasswordResetToken,
} from "@/database/lib/sessions/password-reset-token";

beforeEach(() => {
  cookieValues.clear();
  vi.clearAllMocks();
});

describe("user session behavior", () => {
  it("creates and verifies a session with a valid role", async () => {
    await createUserSession({
      userId: "user-1",
      email: "user@example.com",
      role: "ADMIN",
    });

    await expect(verifyUserSession()).resolves.toMatchObject({
      userId: "user-1",
      email: "user@example.com",
      role: "ADMIN",
    });
  });

  it("returns the session for requireAuth when it is valid", async () => {
    await createUserSession({
      userId: "user-1",
      email: "user@example.com",
      role: "USER",
    });

    await expect(requireAuth()).resolves.toMatchObject({ userId: "user-1" });
  });

  it("removes the session cookie when deleting", async () => {
    await createUserSession({
      userId: "user-1",
      email: "user@example.com",
      role: "USER",
    });
    await deleteUserSession();

    await expect(verifyUserSession()).resolves.toBeNull();
  });
});

describe("checkout session behavior", () => {
  it("returns the same payload after create and verify", async () => {
    const payload = {
      firstName: "John",
      lastName: "Doe",
      phoneNumber: "1234567890",
      specialRequests: "No peanuts",
    };

    await createCheckoutSession(payload);

    await expect(verifyCheckoutSession()).resolves.toEqual(payload);
  });

  it("returns an empty session when the cookie is missing", async () => {
    await expect(verifyCheckoutSession()).resolves.toEqual({
      firstName: "",
      lastName: "",
      phoneNumber: "",
      specialRequests: "",
    });
  });

  it("returns an empty session when the cookie is invalid", async () => {
    cookieValues.set("checkout_session", "not-a-valid-token");

    await expect(verifyCheckoutSession()).resolves.toEqual({
      firstName: "",
      lastName: "",
      phoneNumber: "",
      specialRequests: "",
    });
  });

  it("removes the checkout cookie when deleting", async () => {
    await createCheckoutSession({
      firstName: "John",
      lastName: "Doe",
      phoneNumber: "1234567890",
      specialRequests: "",
    });
    await deleteCheckoutSession();

    await expect(verifyCheckoutSession()).resolves.toEqual({
      firstName: "",
      lastName: "",
      phoneNumber: "",
      specialRequests: "",
    });
  });
});

describe("password reset token behavior", () => {
  it("verifies a created token to the same payload", async () => {
    const payload = { userId: "user-1", email: "user@example.com" };
    const token = await createPasswordResetToken(payload);

    await expect(verifyPasswordResetToken(token)).resolves.toEqual(payload);
  });

  it("returns null for an invalid token", async () => {
    await expect(verifyPasswordResetToken("not-a-token")).resolves.toBeNull();
  });
});
