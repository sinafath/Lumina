import { describe, expect, it, vi, beforeEach } from "vitest";

const cookieStore = {
  _cookies: new Map<string, string>(),
  get: vi.fn((name: string) => {
    const v = cookieStore._cookies.get(name);
    return v ? { value: v } : undefined;
  }),
  set: vi.fn((name: string, value: string) => {
    cookieStore._cookies.set(name, value);
  }),
  delete: vi.fn((name: string) => {
    cookieStore._cookies.delete(name);
  }),
};

vi.mock("next/headers", () => ({
  cookies: async () => cookieStore,
}));

import {
  createUserSession,
  verifyUserSession,
  deleteUserSession,
  requireAuth,
} from "@/database/lib/sessions/user-session";

beforeEach(() => {
  cookieStore._cookies.clear();
  vi.clearAllMocks();
});

describe("user session", () => {
  it("creates a session cookie", async () => {
    await createUserSession({ userId: "42", email: "a@b.com", role: "USER" });
    expect(cookieStore.set).toHaveBeenCalled();
    expect(cookieStore._cookies.has("session")).toBe(true);
  });

  it("verifies a valid session", async () => {
    await createUserSession({ userId: "42", email: "a@b.com", role: "USER" });
    const payload = await verifyUserSession();
    expect(payload).not.toBeNull();
    expect(payload?.userId).toBe("42");
    expect(payload?.email).toBe("a@b.com");
  });

  it("returns null when no cookie", async () => {
    expect(await verifyUserSession()).toBeNull();
  });

  it("returns null for tampered token", async () => {
    await createUserSession({ userId: "42", email: "a@b.com" });
    const token = cookieStore._cookies.get("session")!;
    cookieStore._cookies.set("session", token.slice(0, -3) + "abc");
    expect(await verifyUserSession()).toBeNull();
  });

  it("deletes the session cookie", async () => {
    await createUserSession({ userId: "42", email: "a@b.com" });
    await deleteUserSession();
    expect(cookieStore.delete).toHaveBeenCalledWith("session");
  });

  it("requireAuth throws without session", async () => {
    await expect(requireAuth()).rejects.toThrow(/Unauthorized/);
  });

  it("requireAuth returns payload with session", async () => {
    await createUserSession({ userId: "42", email: "a@b.com" });
    const p = await requireAuth();
    expect(p.userId).toBe("42");
  });
});
