import { describe, expect, it, vi, beforeEach } from "vitest";

const cookieStore = {
  _cookies: new Map<string, { value: string; opts: { httpOnly?: boolean; secure?: boolean; sameSite?: "lax"; path?: string; maxAge?: number } }>(),
  set: vi.fn((name: string, value: string, opts: { httpOnly?: boolean; secure?: boolean; sameSite?: "lax"; path?: string; maxAge?: number }) => {
    cookieStore._cookies.set(name, { value, opts });
  }),
};

vi.mock("next/headers", () => ({
  cookies: async () => cookieStore,
}));

vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`NEXT_REDIRECT:${url}`);
  },
}));

vi.mock("arctic", () => ({
  generateState: () => "state123",
  generateCodeVerifier: () => "verifier123",
}));

const mockCreateAuthorizationURL = vi.fn(() => new URL("https://accounts.google.com/o/oauth2/auth"));
vi.mock("@/database/lib/google", () => ({
  default: { createAuthorizationURL: (...args: Parameters<typeof mockCreateAuthorizationURL>) => mockCreateAuthorizationURL(...args) },
}));

import signInWithGoogleAction from "@/actions/auth/google-auth";

beforeEach(() => {
  cookieStore._cookies.clear();
  vi.clearAllMocks();
});

describe("signInWithGoogleAction", () => {
  it("sets oauth cookies and redirects", async () => {
    await expect(signInWithGoogleAction()).rejects.toThrow(/NEXT_REDIRECT/);
    expect(cookieStore.set).toHaveBeenCalledWith(
      "google_oauth_state",
      "state123",
      expect.any(Object),
    );
    expect(cookieStore.set).toHaveBeenCalledWith(
      "google_code_verifier",
      "verifier123",
      expect.any(Object),
    );
    expect(mockCreateAuthorizationURL).toHaveBeenCalled();
  });
});
