import { describe, expect, it } from "vitest";
import { loginSchema } from "@/ui/features/Forms/schema/loginSchema";
import { searchSchema } from "@/ui/features/Forms/schema/searchSchema";

const loginMessages = {
  emailRequired: "Email is required",
  invalidEmail: "Invalid email",
  passwordRequired: "Password is required",
};

describe("security: input validation", () => {
  it("rejects SQL injection payload in login email", () => {
    const result = loginSchema(loginMessages).safeParse({
      email: "admin'--",
      password: "secret",
    });
    expect(result.success).toBe(false);
  });

  it("rejects negative guest count", () => {
    const result = searchSchema.safeParse({ guests: { adults: -1, children: 0 } });
    expect(result.success).toBe(false);
  });

  it("rejects guest count above max", () => {
    const result = searchSchema.safeParse({ guests: { adults: 10, children: 0 } });
    expect(result.success).toBe(false);
  });

  it("rejects spot count overflow via adults 9999", () => {
    const result = searchSchema.safeParse({ guests: { adults: 9999, children: 0 } });
    expect(result.success).toBe(false);
  });

  it("documents XSS payload is not stripped by schema (sanitization must happen at render)", () => {
    const result = loginSchema(loginMessages).safeParse({
      email: "a@b.com",
      password: "<script>alert(1)</script>",
    });
    expect(result.success).toBe(true);
  });
});