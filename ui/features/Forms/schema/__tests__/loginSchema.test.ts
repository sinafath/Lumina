import { describe, expect, it } from "vitest";
import { loginSchema } from "@/ui/features/Forms/schema/loginSchema";

const messages = {
  emailRequired: "Email is required",
  invalidEmail: "Invalid email",
  passwordRequired: "Password is required",
};

describe("loginSchema", () => {
  it("parses valid input", () => {
    const result = loginSchema(messages).safeParse({
      email: "a@b.com",
      password: "secret",
    });
    expect(result.success).toBe(true);
  });

  it("fails on invalid email", () => {
    const result = loginSchema(messages).safeParse({
      email: "not-email",
      password: "secret",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.path[0]).toBe("email");
    }
  });

  it("fails on empty password", () => {
    const result = loginSchema(messages).safeParse({
      email: "a@b.com",
      password: "",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.path[0]).toBe("password");
    }
  });

  it("trims the email", () => {
    const result = loginSchema(messages).safeParse({
      email: "  A@B.com  ",
      password: "x",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("A@B.com");
    }
  });
});