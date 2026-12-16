import { describe, expect, it } from "vitest";

import { loginSchema } from "@/database/schema/loginSchema";
import { signUpSchema } from "@/database/schema/signUpSchema";
import { checkoutDetailsSchema } from "@/database/schema/checkoutDetailsSchema";
import { hostSchema } from "@/database/schema/hostSchema";
import destinationsSchema from "@/database/schema/destinationsSchema";
import { searchSchema } from "@/database/schema/searchSchema";

const authMessages = {
  emailRequired: "Email is required",
  invalidEmail: "Invalid email",
  passwordRequired: "Password is required",
  nameRequired: "Name is required",
  passwordMin: "Password too short",
  passwordsDoNotMatch: "Passwords do not match",
};

describe("schema vulnerabilities 1-2: loginSchema", () => {
  it("rejects an overly long email", () => {
    const result = loginSchema(authMessages).safeParse({
      email: `${"a".repeat(10000)}@example.com`,
      password: "password",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an overly long password", () => {
    const result = loginSchema(authMessages).safeParse({
      email: "user@example.com",
      password: "p".repeat(10000),
    });
    expect(result.success).toBe(false);
  });
});

describe("schema vulnerabilities 3-5: signUpSchema", () => {
  it("rejects an overly long first name", () => {
    const result = signUpSchema(authMessages).safeParse({
      firstName: "a".repeat(10000),
      lastName: "Doe",
      email: "user@example.com",
      password: "password123",
      confirmPassword: "password123",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an overly long last name", () => {
    const result = signUpSchema(authMessages).safeParse({
      firstName: "John",
      lastName: "a".repeat(10000),
      email: "user@example.com",
      password: "password123",
      confirmPassword: "password123",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an overly long email", () => {
    const result = signUpSchema(authMessages).safeParse({
      firstName: "John",
      lastName: "Doe",
      email: `${"a".repeat(10000)}@example.com`,
      password: "password123",
      confirmPassword: "password123",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an overly long password", () => {
    const result = signUpSchema(authMessages).safeParse({
      firstName: "John",
      lastName: "Doe",
      email: "user@example.com",
      password: `p${"a".repeat(10000)}`,
      confirmPassword: `p${"a".repeat(10000)}`,
    });
    expect(result.success).toBe(false);
  });
});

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

describe("schema vulnerabilities 9-10: hostSchema", () => {
  const hostMessages = {
    requiredField: "Required",
    invalidEmail: "Invalid email",
  };

  it("rejects an overly long name", () => {
    const result = hostSchema(hostMessages).safeParse({
      name: "a".repeat(10000),
      type: "Tour",
      email: "host@example.com",
      description: "desc",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an overly long type", () => {
    const result = hostSchema(hostMessages).safeParse({
      name: "Host",
      type: "a".repeat(10000),
      email: "host@example.com",
      description: "desc",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an overly long description", () => {
    const result = hostSchema(hostMessages).safeParse({
      name: "Host",
      type: "Tour",
      email: "host@example.com",
      description: "a".repeat(10000),
    });
    expect(result.success).toBe(false);
  });

  it("rejects an overly long email", () => {
    const result = hostSchema(hostMessages).safeParse({
      name: "Host",
      type: "Tour",
      email: `${"a".repeat(10000)}@example.com`,
      description: "desc",
    });
    expect(result.success).toBe(false);
  });
});

describe("schema vulnerabilities 11-12: destinationsSchema", () => {
  it("rejects an overly long where filter", () => {
    const result = destinationsSchema.safeParse({
      where: "a".repeat(10000),
    });
    expect(result.success).toBe(false);
  });

  it("rejects an overly long region filter", () => {
    const result = destinationsSchema.safeParse({
      region: "a".repeat(10000),
    });
    expect(result.success).toBe(false);
  });

  it("rejects an overly large page number", () => {
    const result = destinationsSchema.safeParse({
      page: 1000000,
    });
    expect(result.success).toBe(false);
  });

  it("rejects a negative page number", () => {
    const result = destinationsSchema.safeParse({
      page: -1,
    });
    expect(result.success).toBe(false);
  });
});

describe("schema vulnerabilities 13-15: searchSchema", () => {
  it("rejects too many where items", () => {
    const result = searchSchema.safeParse({
      where: Array.from({ length: 1000 }, (_, i) => `city-${i}`),
    });
    expect(result.success).toBe(false);
  });

  it("rejects overly long where items", () => {
    const result = searchSchema.safeParse({
      where: ["a".repeat(10000)],
    });
    expect(result.success).toBe(false);
  });

  it("rejects an overly long experience value", () => {
    const result = searchSchema.safeParse({
      experience: "a".repeat(10000),
    });
    expect(result.success).toBe(false);
  });

  it("rejects an overly long category value", () => {
    const result = searchSchema.safeParse({
      category: "a".repeat(10000),
    });
    expect(result.success).toBe(false);
  });

  it("rejects a negative page number", () => {
    const result = searchSchema.safeParse({
      page: -1,
    });
    expect(result.success).toBe(false);
  });

  it("rejects an overly large page number", () => {
    const result = searchSchema.safeParse({
      page: 1000000,
    });
    expect(result.success).toBe(false);
  });
});
