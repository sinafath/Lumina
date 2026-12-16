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
  createCheckoutSession,
  verifyCheckoutSession,
  deleteCheckoutSession,
} from "@/database/lib/sessions/checkout-session";

beforeEach(() => {
  cookieStore._cookies.clear();
  vi.clearAllMocks();
});

describe("checkout session", () => {
  it("creates a checkout_session cookie", async () => {
    await createCheckoutSession({
      firstName: "John",
      lastName: "Doe",
      phoneNumber: "",
      specialRequests: "",
    });
    expect(cookieStore._cookies.has("checkout_session")).toBe(true);
  });

  it("verifies a valid session", async () => {
    await createCheckoutSession({
      firstName: "John",
      lastName: "Doe",
      phoneNumber: "123",
      specialRequests: "none",
    });
    const data = await verifyCheckoutSession();
    expect(data.firstName).toBe("John");
    expect(data.phoneNumber).toBe("123");
  });

  it("returns empty session when no cookie", async () => {
    const data = await verifyCheckoutSession();
    expect(data.firstName).toBe("");
    expect(data.lastName).toBe("");
  });

  it("returns empty session for tampered token", async () => {
    await createCheckoutSession({
      firstName: "John",
      lastName: "Doe",
      phoneNumber: "",
      specialRequests: "",
    });
    const token = cookieStore._cookies.get("checkout_session")!;
    cookieStore._cookies.set("checkout_session", token.slice(0, -3) + "abc");
    const data = await verifyCheckoutSession();
    expect(data.firstName).toBe("");
  });

  it("deletes the cookie", async () => {
    await deleteCheckoutSession();
    expect(cookieStore.delete).toHaveBeenCalledWith("checkout_session");
  });
});
