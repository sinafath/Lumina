import { describe, expect, it, vi, beforeEach } from "vitest";

const mockEnforceIpRateLimit = vi.fn().mockResolvedValue(undefined);
vi.mock("@/database/lib/rate-limit/rate-limit-guard", () => ({
  enforceIpRateLimit: (...args: unknown[]) => mockEnforceIpRateLimit(...args),
}));

const mockCheckIpRateLimit = vi.fn().mockResolvedValue({ ok: true });
vi.mock("@/database/lib/rate-limit/rate-limit", () => ({
  checkIpRateLimit: (...args: unknown[]) => mockCheckIpRateLimit(...args),
}));

const mockGetProfile = vi.fn().mockResolvedValue(null);
vi.mock("@/database/services/user-service", () => ({
  getProfile: (...args: unknown[]) => mockGetProfile(...args),
}));

const mockGetExperienceCardDataBySlug = vi.fn().mockResolvedValue({
  slug: "exp",
  formattedPrice: "$10",
  price: { amountCents: 1000, currency: "USD" },
});
vi.mock("@/database/services/experience-service", () => ({
  getExperienceCardDataBySlug: (...args: unknown[]) => mockGetExperienceCardDataBySlug(...args),
}));

const mockCreateCheckoutSession = vi.fn().mockResolvedValue(undefined);
const mockVerifyCheckoutSession = vi.fn().mockResolvedValue({ phoneNumber: "", specialRequests: "" });
vi.mock("@/database/lib/sessions/checkout-session", () => ({
  createCheckoutSession: (...args: unknown[]) => mockCreateCheckoutSession(...args),
  verifyCheckoutSession: (...args: unknown[]) => mockVerifyCheckoutSession(...args),
}));

const mockVerifyUserSession = vi.fn().mockResolvedValue(null);
vi.mock("@/database/lib/sessions/user-session", () => ({
  verifyUserSession: (...args: unknown[]) => mockVerifyUserSession(...args),
}));

import { getCheckoutSummary, getCheckoutGuestDetails, submitCheckoutDetails } from "@/database/services/checkout-service";

beforeEach(() => {
  vi.clearAllMocks();
  mockEnforceIpRateLimit.mockResolvedValue(undefined);
  mockCheckIpRateLimit.mockResolvedValue({ ok: true });
  mockGetProfile.mockResolvedValue(null);
  mockGetExperienceCardDataBySlug.mockResolvedValue({
    slug: "exp",
    formattedPrice: "$10",
    price: { amountCents: 1000, currency: "USD" },
  });
  mockCreateCheckoutSession.mockResolvedValue(undefined);
  mockVerifyCheckoutSession.mockResolvedValue({ phoneNumber: "", specialRequests: "" });
  mockVerifyUserSession.mockResolvedValue(null);
});

describe("checkout-service vulnerability 5: getCheckoutSummary zero guests", () => {
  it("rejects a checkout with zero guests", async () => {
    const result = await getCheckoutSummary(
      { experience: "exp", guests: { adults: 0, children: 0 } } as never,
      "en" as never,
    );
    expect(result).toBeNull();
  });
});

describe("checkout-service vulnerability 6: submitCheckoutDetails oversized specialRequests", () => {
  it("rejects an oversized specialRequests value", async () => {
    const result = await submitCheckoutDetails(
      {
        firstName: "John",
        lastName: "Doe",
        phoneNumber: "1234567890",
        specialRequests: "a".repeat(10000),
      },
      "Required",
      "Too many attempts",
    );
    expect(result.success).toBe(false);
  });
});

describe("checkout-service vulnerability 7: submitCheckoutDetails invalid phone", () => {
  it("rejects an invalid phone number", async () => {
    const result = await submitCheckoutDetails(
      {
        firstName: "John",
        lastName: "Doe",
        phoneNumber: "not-a-phone",
        specialRequests: "",
      },
      "Required",
      "Too many attempts",
    );
    expect(result.success).toBe(false);
  });
});

// --- happy paths and normal rules ---

describe("checkout-service: getCheckoutSummary", () => {
  it("returns summary for valid checkout", async () => {
    const result = await getCheckoutSummary(
      new URLSearchParams("experience=exp&a=1&c=1&from=2024-01-01&to=2024-02-01"),
      "en" as never,
    );
    expect(result).not.toBeNull();
    expect(result?.slug).toBe("exp");
    expect(result?.totalGuests).toBe(2);
  });

  it("returns null when slug is missing", async () => {
    const result = await getCheckoutSummary(
      { guests: { adults: 1, children: 0 } } as never,
      "en" as never,
    );
    expect(result).toBeNull();
  });

  it("returns null when experience is missing", async () => {
    mockGetExperienceCardDataBySlug.mockResolvedValue(null);
    const result = await getCheckoutSummary(
      { experience: "missing", guests: { adults: 1, children: 0 } } as never,
      "en" as never,
    );
    expect(result).toBeNull();
  });
});

describe("checkout-service: getCheckoutGuestDetails", () => {
  it("merges profile and session data when user is logged in", async () => {
    mockVerifyUserSession.mockResolvedValue({ userId: "1", email: "u@example.com", role: "USER" });
    mockGetProfile.mockResolvedValue({ firstName: "John", lastName: "Doe" });
    mockVerifyCheckoutSession.mockResolvedValue({ phoneNumber: "123", specialRequests: "none" });
    const result = await getCheckoutGuestDetails();
    expect(result).toMatchObject({ firstName: "John", lastName: "Doe", phoneNumber: "123", specialRequests: "none" });
  });

  it("returns session data without profile when not logged in", async () => {
    mockVerifyUserSession.mockResolvedValue(null);
    mockVerifyCheckoutSession.mockResolvedValue({ phoneNumber: "123", specialRequests: "" });
    const result = await getCheckoutGuestDetails();
    expect(result).toMatchObject({ phoneNumber: "123", specialRequests: "" });
    expect(result.firstName).toBeUndefined();
  });
});

describe("checkout-service: submitCheckoutDetails", () => {
  it("succeeds with valid details", async () => {
    const result = await submitCheckoutDetails(
      { firstName: "John", lastName: "Doe", phoneNumber: "123", specialRequests: "" },
      "Required",
      "Too many attempts",
    );
    expect(result.success).toBe(true);
    expect(mockCreateCheckoutSession).toHaveBeenCalled();
  });

  it("fails when rate limit is exceeded", async () => {
    mockCheckIpRateLimit.mockResolvedValue({ ok: false });
    const result = await submitCheckoutDetails(
      { firstName: "John", lastName: "Doe", phoneNumber: "123", specialRequests: "" },
      "Required",
      "Too many attempts",
    );
    expect(result.success).toBe(false);
    expect((result as { error?: string }).error).toBe("Too many attempts");
  });
});