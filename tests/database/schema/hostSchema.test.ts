import { hostSchemaClient } from "@/database/schema/sharedClient/hostSchemaClient";
import { describe, expect, it } from "vitest";


describe("hostSchemaClient", () => {
  const msgs = { requiredField: "Required", invalidEmail: "Invalid email" };
  const valid = {
    name: "Host",
    type: "Tour",
    email: "host@example.com",
    description: "desc",
  };

  it("parses a valid host", () => {
    expect(hostSchemaClient(msgs).safeParse(valid).success).toBe(true);
  });

  it("trims fields", () => {
    const result = hostSchemaClient(msgs).safeParse({
      name: "  Host  ",
      type: "  Tour  ",
      email: "  host@example.com  ",
      description: "  desc  ",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual(valid);
    }
  });

  for (const field of ["name", "type", "email", "description"] as const) {
    it(`rejects an empty ${field}`, () => {
      const result = hostSchemaClient(msgs).safeParse({ ...valid, [field]: "" });
      expect(result.success).toBe(false);
    });

    it(`rejects whitespace-only ${field}`, () => {
      const result = hostSchemaClient(msgs).safeParse({ ...valid, [field]: "   " });
      expect(result.success).toBe(false);
    });

    it(`rejects missing ${field}`, () => {
      const missingField: Partial<typeof valid> = { ...valid };
      delete missingField[field];
      const result = hostSchemaClient(msgs).safeParse(missingField);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((issue) => issue.message === msgs.requiredField)).toBe(true);
      }
    });

    it(`rejects non-string ${field}`, () => {
      const result = hostSchemaClient(msgs).safeParse({ ...valid, [field]: 123 });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((issue) => issue.message === msgs.requiredField)).toBe(true);
      }
    });
  }

  it("rejects invalid email", () => {
    const result = hostSchemaClient(msgs).safeParse({ ...valid, email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("accepts name at 100 characters", () => {
    const result = hostSchemaClient(msgs).safeParse({ ...valid, name: "a".repeat(100) });
    expect(result.success).toBe(true);
  });

  it("rejects name over 100 characters", () => {
    const result = hostSchemaClient(msgs).safeParse({ ...valid, name: "a".repeat(101) });
    expect(result.success).toBe(false);
  });

  it("accepts type at 100 characters", () => {
    const result = hostSchemaClient(msgs).safeParse({ ...valid, type: "a".repeat(100) });
    expect(result.success).toBe(true);
  });

  it("rejects type over 100 characters", () => {
    const result = hostSchemaClient(msgs).safeParse({ ...valid, type: "a".repeat(101) });
    expect(result.success).toBe(false);
  });

  it("accepts email at 254 characters", () => {
    const email = `${"a".repeat(242)}@example.com`;
    expect(email).toHaveLength(254);
    const result = hostSchemaClient(msgs).safeParse({ ...valid, email });
    expect(result.success).toBe(true);
  });

  it("rejects email over 254 characters", () => {
    const email = `${"a".repeat(243)}@example.com`;
    expect(email).toHaveLength(255);
    const result = hostSchemaClient(msgs).safeParse({ ...valid, email });
    expect(result.success).toBe(false);
  });

  it("accepts description at 1000 characters", () => {
    const result = hostSchemaClient(msgs).safeParse({ ...valid, description: "a".repeat(1000) });
    expect(result.success).toBe(true);
  });

  it("rejects description over 1000 characters", () => {
    const result = hostSchemaClient(msgs).safeParse({ ...valid, description: "a".repeat(1001) });
    expect(result.success).toBe(false);
  });

  it("uses requiredField for empty and whitespace-only fields", () => {
    for (const field of ["name", "type", "email", "description"] as const) {
      const result = hostSchemaClient(msgs).safeParse({ ...valid, [field]: "   " });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((issue) => issue.message === msgs.requiredField)).toBe(true);
      }
    }
  });

  it("uses invalidEmail for malformed and overlong email values", () => {
    for (const email of ["not-an-email", `${"a".repeat(243)}@example.com`]) {
      const result = hostSchemaClient(msgs).safeParse({ ...valid, email });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((issue) => issue.message === msgs.invalidEmail)).toBe(true);
      }
    }
  });
});