import { describe, expect, it, vi, beforeEach } from "vitest";

const mockCreateCheckoutSession = vi.fn();
vi.mock("@/database/lib/sessions/checkout-session", () => ({
  createCheckoutSession: (...args: Parameters<typeof mockCreateCheckoutSession>) => mockCreateCheckoutSession(...args),
}));

import { submitCheckoutDetails } from "@/database/services/checkout-service";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("submitCheckoutDetails", () => {
  it("rejects empty firstName", async () => {
    const res = await submitCheckoutDetails(
      {
        firstName: "",
        lastName: "Doe",
        phoneNumber: "",
        specialRequests: "",
      },
      "Required",
      "Too many attempts. Please try again later.",
    );
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.fieldErrors?.firstName).toBeDefined();
    }
  });

  it("succeeds and creates session for valid data", async () => {
    const res = await submitCheckoutDetails(
      {
        firstName: "John",
        lastName: "Doe",
        phoneNumber: "",
        specialRequests: "",
      },
      "Required",
      "Too many attempts. Please try again later.",
    );
    expect(res).toMatchObject({ success: true });
    expect(mockCreateCheckoutSession).toHaveBeenCalled();
  });
});