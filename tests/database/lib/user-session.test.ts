import { describe, expect, it, vi, beforeEach } from "vitest";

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
});