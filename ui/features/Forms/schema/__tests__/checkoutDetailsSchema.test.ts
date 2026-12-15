import { describe, expect, it } from "vitest";
import { checkoutDetailsSchema } from "@/ui/features/Forms/schema/checkoutDetailsSchema";

describe("checkoutDetailsSchema", () => {
  it("fails on empty firstName", () => {
    const result = checkoutDetailsSchema("Required").safeParse({
      firstName: "",
      lastName: "Doe",
    });
    expect(result.success).toBe(false);
  });

  it("fails on whitespace lastName", () => {
    const result = checkoutDetailsSchema("Required").safeParse({
      firstName: "John",
      lastName: "   ",
    });
    expect(result.success).toBe(false);
  });

  it("defaults phoneNumber to empty string", () => {
    const result = checkoutDetailsSchema("Required").safeParse({
      firstName: "John",
      lastName: "Doe",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.phoneNumber).toBe("");
    }
  });

  it("defaults specialRequests to empty string", () => {
    const result = checkoutDetailsSchema("Required").safeParse({
      firstName: "John",
      lastName: "Doe",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.specialRequests).toBe("");
    }
  });

  it("parses minimal valid input", () => {
    const result = checkoutDetailsSchema("Required").safeParse({
      firstName: "John",
      lastName: "Doe",
    });
    expect(result.success).toBe(true);
  });
});