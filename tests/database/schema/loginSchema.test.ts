import loginSchemaClient from "@/database/schema/sharedClient/loginSchemaClient";
import { describe, expect, it } from "vitest";


const authMessages = {
  emailRequired: "Email is required",
  invalidEmail: "Invalid email",
  passwordRequired: "Password is required",
  nameRequired: "Name is required",
  passwordMin: "Password too short",
  passwordsDoNotMatch: "Passwords do not match",
};

describe("schema vulnerabilities 1-2: loginSchemaClient", () => {
  it("rejects an overly long email", () => {
    const result = loginSchemaClient(authMessages).safeParse({
      email: `${"a".repeat(10000)}@example.com`,
      password: "password",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an overly long password", () => {
    const result = loginSchemaClient(authMessages).safeParse({
      email: "user@example.com",
      password: "p".repeat(10000),
    });
    expect(result.success).toBe(false);
  });
});

describe("loginSchemaClient rules", () => {
  it("parses valid credentials", () => {
    const result = loginSchemaClient(authMessages).safeParse({ email: "a@b.com", password: "secret" });
    expect(result.success).toBe(true);
  });
  it("trims email", () => {
    const result = loginSchemaClient(authMessages).safeParse({ email: "  a@b.com  ", password: "secret" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.email).toBe("a@b.com");
  });
  it("rejects empty email", () => {
    const result = loginSchemaClient(authMessages).safeParse({ email: "", password: "secret" });
    expect(result.success).toBe(false);
  });
  it("rejects empty password", () => {
    const result = loginSchemaClient(authMessages).safeParse({ email: "a@b.com", password: "" });
    expect(result.success).toBe(false);
  });
  it("rejects invalid email format", () => {
    const result = loginSchemaClient(authMessages).safeParse({ email: "not-an-email", password: "secret" });
    expect(result.success).toBe(false);
  });
  it("uses provided error messages", () => {
    const result = loginSchemaClient(authMessages).safeParse({ email: "", password: "" });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.issues[0].message).toBe(authMessages.emailRequired);
  });
});