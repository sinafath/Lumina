import { describe, expect, it } from "vitest";

import { signUpSchema } from "@/database/lib/schema/signUpSchema";

const authMessages = {
  emailRequired: "Email is required",
  invalidEmail: "Invalid email",
  passwordRequired: "Password is required",
  nameRequired: "Name is required",
  passwordMin: "Password too short",
  passwordsDoNotMatch: "Passwords do not match",
};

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

describe("signUpSchema rules", () => {
  const valid = {
    firstName: "John",
    lastName: "Doe",
    email: "user@example.com",
    password: "password123",
    confirmPassword: "password123",
  };
  it("parses valid signup", () => {
    const result = signUpSchema(authMessages).safeParse(valid);
    expect(result.success).toBe(true);
  });
  it("trims names and email", () => {
    const result = signUpSchema(authMessages).safeParse({ ...valid, firstName: "  John  ", email: "  user@example.com  " });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.firstName).toBe("John");
      expect(result.data.email).toBe("user@example.com");
    }
  });
  it("rejects empty first name", () => {
    const result = signUpSchema(authMessages).safeParse({ ...valid, firstName: "" });
    expect(result.success).toBe(false);
  });
  it("rejects empty last name", () => {
    const result = signUpSchema(authMessages).safeParse({ ...valid, lastName: "" });
    expect(result.success).toBe(false);
  });
  it("rejects invalid email", () => {
    const result = signUpSchema(authMessages).safeParse({ ...valid, email: "not-an-email" });
    expect(result.success).toBe(false);
  });
  it("rejects password under 8 chars", () => {
    const result = signUpSchema(authMessages).safeParse({ ...valid, password: "pass1", confirmPassword: "pass1" });
    expect(result.success).toBe(false);
  });
  it("rejects password missing a digit", () => {
    const result = signUpSchema(authMessages).safeParse({ ...valid, password: "passwordonly", confirmPassword: "passwordonly" });
    expect(result.success).toBe(false);
  });
  it("rejects password mismatch", () => {
    const result = signUpSchema(authMessages).safeParse({ ...valid, confirmPassword: "different123" });
    expect(result.success).toBe(false);
  });
  it("rejects empty confirmPassword", () => {
    const result = signUpSchema(authMessages).safeParse({ ...valid, confirmPassword: "" });
    expect(result.success).toBe(false);
  });
});