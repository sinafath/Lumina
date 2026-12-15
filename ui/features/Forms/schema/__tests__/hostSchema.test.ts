import { describe, expect, it } from "vitest";
import { hostSchema } from "@/ui/features/Forms/schema/hostSchema";

const messages = {
  requiredField: "Required",
  invalidEmail: "Invalid email",
};

describe("hostSchema", () => {
  it("fails on invalid email", () => {
    const result = hostSchema(messages).safeParse({
      name: "Host",
      type: "tour",
      email: "no-at-sign",
      description: "desc",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.path[0]).toBe("email");
    }
  });

  it("fails on empty description", () => {
    const result = hostSchema(messages).safeParse({
      name: "Host",
      type: "tour",
      email: "a@b.com",
      description: "",
    });
    expect(result.success).toBe(false);
  });

  it("fails on whitespace name", () => {
    const result = hostSchema(messages).safeParse({
      name: "   ",
      type: "tour",
      email: "a@b.com",
      description: "desc",
    });
    expect(result.success).toBe(false);
  });

  it("parses valid input", () => {
    const result = hostSchema(messages).safeParse({
      name: "Host",
      type: "tour",
      email: "a@b.com",
      description: "desc",
    });
    expect(result.success).toBe(true);
  });
});