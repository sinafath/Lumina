import { describe, expect, it, vi, beforeEach } from "vitest";

const mockCookies = vi.hoisted(() => vi.fn());
vi.mock("next/headers", () => ({ cookies: (...args: unknown[]) => mockCookies(...args) }));
const mockJwtVerify = vi.hoisted(() => vi.fn());
vi.mock("jose", () => ({
  SignJWT: class { },
  jwtVerify: (...args: unknown[]) => mockJwtVerify(...args),
}));

import {
  verifyUserSession,
  requireAuth,
} from "@/database/lib/sessions/user-session";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("user-session role validation", () => {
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
  it("returns session when payload is valid", async () => {
    const session = {
      userId: "1",
      email: "a@b.com",
      role: "USER",
    };

    mockCookies.mockResolvedValue({
      get: () => ({ value: "token" }),
    });

    mockJwtVerify.mockResolvedValue({
      payload: session,
    });

    await expect(verifyUserSession()).resolves.toEqual(session);
  });

  it("returns null when JWT verification fails", async () => {
    mockCookies.mockResolvedValue({
      get: () => ({ value: "invalid-token" }),
    });

    mockJwtVerify.mockRejectedValue(new Error("Invalid token"));

    await expect(verifyUserSession()).resolves.toBeNull();
  });

  it("returns null when payload is malformed", async () => {
    mockCookies.mockResolvedValue({
      get: () => ({ value: "token" }),
    });

    mockJwtVerify.mockResolvedValue({
      payload: {
        userId: 123,
        email: "a@b.com",
      },
    });

    await expect(verifyUserSession()).resolves.toBeNull();
  });

  it("accepts a session without an optional role", async () => {
    const session = {
      userId: "1",
      email: "a@b.com",
    };

    mockCookies.mockResolvedValue({
      get: () => ({ value: "token" }),
    });

    mockJwtVerify.mockResolvedValue({
      payload: session,
    });

    await expect(verifyUserSession()).resolves.toEqual(session);
  });

  it("returns session when authenticated", async () => {
    const session = {
      userId: "1",
      email: "a@b.com",
      role: "USER",
    };

    mockCookies.mockResolvedValue({
      get: () => ({ value: "token" }),
    });

    mockJwtVerify.mockResolvedValue({
      payload: session,
    });

    await expect(requireAuth()).resolves.toEqual(session);
  });
  it("throws Unauthorized when the session is invalid", async () => {
    mockCookies.mockResolvedValue({
      get: () => ({ value: "invalid-token" }),
    });

    mockJwtVerify.mockRejectedValue(new Error("Invalid token"));

    await expect(requireAuth()).rejects.toThrow("Unauthorized");
  });
});