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

import { getCheckoutSummary, submitCheckoutDetails } from "@/database/services/checkout-service";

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
      { experience: "exp", guests: { adults: 0, children: 0 } },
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