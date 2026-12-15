import { describe, expect, it } from "vitest";
import { signUpSchema } from "@/ui/features/Forms/schema/signUpSchema";

const messages = {
  nameRequired: "Name is required",
  emailRequired: "Email is required",
  invalidEmail: "Invalid email",
  passwordRequired: "Password is required",
  passwordMin: "Password too short",
  passwordsDoNotMatch: "Passwords do not match",
};

describe("signUpSchema", () => {
  it("fails when password is too short", () => {
    const result = signUpSchema(messages).safeParse({
      firstName: "A",
      lastName: "B",
      email: "a@b.com",
      password: "abc",
      confirmPassword: "abc",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.path[0]).toBe("password");
    }
  });

  it("fails when passwords do not match", () => {
    const result = signUpSchema(messages).safeParse({
      firstName: "A",
      lastName: "B",
      email: "a@b.com",
      password: "abcdefgh",
      confirmPassword: "ijklmnop",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.path[0]).toBe("confirmPassword");
    }
  });

  it("fails on whitespace-only name", () => {
    const result = signUpSchema(messages).safeParse({
      firstName: "   ",
      lastName: "B",
      email: "a@b.com",
      password: "abcdefgh",
      confirmPassword: "abcdefgh",
    });
    expect(result.success).toBe(false);
  });

  it("trims the email", () => {
    const result = signUpSchema(messages).safeParse({
      firstName: "A",
      lastName: "B",
      email: "  A@B.com  ",
      password: "abcdefgh",
      confirmPassword: "abcdefgh",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("A@B.com");
    }
  });

  it("parses valid input", () => {
    const result = signUpSchema(messages).safeParse({
      firstName: "A",
      lastName: "B",
      email: "a@b.com",
      password: "abcdefgh",
      confirmPassword: "abcdefgh",
    });
    expect(result.success).toBe(true);
  });
});