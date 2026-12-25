import { describe, expect, it } from "vitest";

import { checkoutDetailsSchema } from "@/database/lib/schema/checkoutDetailsSchema";

describe("schema vulnerabilities 6-8: checkoutDetailsSchema", () => {
  it("rejects an overly long first name", () => {
    const result = checkoutDetailsSchema("Required").safeParse({
      firstName: "a".repeat(10000),
      lastName: "Doe",
      phoneNumber: "123",
      specialRequests: "",
    });
    expect(result.success).toBe(false);
  });
  

  it("rejects an overly long last name", () => {
    const result = checkoutDetailsSchema("Required").safeParse({
      firstName: "John",
      lastName: "a".repeat(10000),
      phoneNumber: "123",
      specialRequests: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid phone number", () => {
    const result = checkoutDetailsSchema("Required").safeParse({
      firstName: "John",
      lastName: "Doe",
      phoneNumber: "not-a-phone",
      specialRequests: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects overly long special requests", () => {
    const result = checkoutDetailsSchema("Required").safeParse({
      firstName: "John",
      lastName: "Doe",
      phoneNumber: "123",
      specialRequests: "a".repeat(10000),
    });
    expect(result.success).toBe(false);
  });
});

describe("checkoutDetailsSchema rules", () => {
  const valid = { firstName: "John", lastName: "Doe", phoneNumber: "123", specialRequests: "" };
  it("parses valid details", () => {
    const result = checkoutDetailsSchema("Required").safeParse(valid);
    expect(result.success).toBe(true);
  });
  it("trims fields", () => {
    const result = checkoutDetailsSchema("Required").safeParse({ ...valid, firstName: "  John  ", lastName: "  Doe  " });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.firstName).toBe("John");
      expect(result.data.lastName).toBe("Doe");
    }
  });
  it("rejects empty first name", () => {
    const result = checkoutDetailsSchema("Required").safeParse({ ...valid, firstName: "" });
    expect(result.success).toBe(false);
  });
  it("rejects empty last name", () => {
    const result = checkoutDetailsSchema("Required").safeParse({ ...valid, lastName: "" });
    expect(result.success).toBe(false);
  });
  it("accepts empty phone (default)", () => {
    const result = checkoutDetailsSchema("Required").safeParse({ firstName: "John", lastName: "Doe" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.phoneNumber).toBe("");
  });
  it("accepts valid phone formats", () => {
    for (const phone of ["123", "+1 (234) 567-890", "123-456"]) {
      const result = checkoutDetailsSchema("Required").safeParse({ ...valid, phoneNumber: phone });
      expect(result.success).toBe(true);
    }
  });
  it("rejects phone over 30 chars", () => {
    const result = checkoutDetailsSchema("Required").safeParse({ ...valid, phoneNumber: "1".repeat(31) });
    expect(result.success).toBe(false);
  });
  it("defaults specialRequests to empty", () => {
    const result = checkoutDetailsSchema("Required").safeParse({ firstName: "John", lastName: "Doe" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.specialRequests).toBe("");
  });
  it("rejects specialRequests over 1000 chars", () => {
    const result = checkoutDetailsSchema("Required").safeParse({ ...valid, specialRequests: "a".repeat(1001) });
    expect(result.success).toBe(false);
  });
});