import { describe, expect, it, vi, beforeEach } from "vitest";

const cookieStore = {
  _cookies: new Map<string, string>(),
  get: vi.fn((name: string) => {
    const v = cookieStore._cookies.get(name);
    return v ? { value: v } : undefined;
  }),
  set: vi.fn(),
  delete: vi.fn((name: string) => {
    cookieStore._cookies.delete(name);
  }),
};

vi.mock("next/headers", () => ({
  cookies: async () => cookieStore,
}));

const mockValidateAuthorizationCode = vi.fn();
vi.mock("@/database/lib/google", () => ({
  default: { validateAuthorizationCode: (...args: Parameters<typeof mockValidateAuthorizationCode>) => mockValidateAuthorizationCode(...args) },
}));

const mockUpsertUserByEmail = vi.fn();
vi.mock("@/database/repositories", () => ({
  upsertUserByEmail: (...args: Parameters<typeof mockUpsertUserByEmail>) => mockUpsertUserByEmail(...args),
}));

const mockCreateUserSession = vi.fn();
vi.mock("@/database/lib/sessions/user-session", () => ({
  createUserSession: (...args: Parameters<typeof mockCreateUserSession>) => mockCreateUserSession(...args),
}));

import { GET } from "@/app/api/auth/google/callback/route";

beforeEach(() => {
  cookieStore._cookies.clear();
  vi.clearAllMocks();
  cookieStore._cookies.set("google_oauth_state", "state123");
  cookieStore._cookies.set("google_code_verifier", "verifier123");
  mockValidateAuthorizationCode.mockResolvedValue({
    accessToken: () => "access-token",
  });
  mockUpsertUserByEmail.mockResolvedValue({ id: 7, email: "u@x.com", role: "USER" });
  global.fetch = vi.fn(async () =>
    new Response(
      JSON.stringify({
        sub: "sub1",
        email: "u@x.com",
        email_verified: true,
        given_name: "U",
        family_name: "X",
        picture: "pic",
      }),
      { status: 200 },
    ),
  );
});

import { NextRequest } from "next/server";

function makeReq(url: string) {
  return new NextRequest(url);
}

describe("google oauth callback", () => {
  it("rejects missing state", async () => {
    const res = await GET(makeReq("http://localhost/api/auth/google/callback?code=abc"));
    expect(res.status).toBe(400);
  });

  it("rejects state mismatch", async () => {
    const res = await GET(
      makeReq("http://localhost/api/auth/google/callback?code=abc&state=wrong"),
    );
    expect(res.status).toBe(400);
  });

  it("rejects missing code", async () => {
    const res = await GET(
      makeReq("http://localhost/api/auth/google/callback?state=state123"),
    );
    expect(res.status).toBe(400);
  });

  it("completes oauth and redirects home", async () => {
    const res = await GET(
      makeReq("http://localhost/api/auth/google/callback?code=abc&state=state123"),
    );
    expect(res.status).toBe(307);
    expect(mockUpsertUserByEmail).toHaveBeenCalled();
    expect(mockCreateUserSession).toHaveBeenCalledWith(
      expect.objectContaining({ userId: "7", email: "u@x.com" }),
    );
    expect(cookieStore.delete).toHaveBeenCalledWith("google_oauth_state");
  });

  it("returns 500 on failure", async () => {
    mockValidateAuthorizationCode.mockRejectedValue(new Error("bad"));
    const res = await GET(
      makeReq("http://localhost/api/auth/google/callback?code=abc&state=state123"),
    );
    expect(res.status).toBe(500);
  });
});
