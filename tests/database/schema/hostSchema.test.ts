import { describe, expect, it } from "vitest";

import hostSchema from "@/database/schema/hostSchema";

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

describe("hostSchema rules", () => {
  const msgs = { requiredField: "Required", invalidEmail: "Invalid email" };
  const valid = { name: "Host", type: "Tour", email: "host@example.com", description: "desc" };
  it("parses valid host", () => {
    const result = hostSchema(msgs).safeParse(valid);
    expect(result.success).toBe(true);
  });
  for (const field of ["name", "type", "email", "description"] as const) {
    it(`rejects empty ${field}`, () => {
      const result = hostSchema(msgs).safeParse({ ...valid, [field]: "" });
      expect(result.success).toBe(false);
    });
  }
  it("rejects invalid email", () => {
    const result = hostSchema(msgs).safeParse({ ...valid, email: "not-an-email" });
    expect(result.success).toBe(false);
  });
  it("rejects name over 100 chars", () => {
    const result = hostSchema(msgs).safeParse({ ...valid, name: "a".repeat(101) });
    expect(result.success).toBe(false);
  });
  it("rejects type over 100 chars", () => {
    const result = hostSchema(msgs).safeParse({ ...valid, type: "a".repeat(101) });
    expect(result.success).toBe(false);
  });
  it("rejects email over 254 chars", () => {
    const result = hostSchema(msgs).safeParse({ ...valid, email: `${"a".repeat(250)}@example.com` });
    expect(result.success).toBe(false);
  });
  it("rejects description over 1000 chars", () => {
    const result = hostSchema(msgs).safeParse({ ...valid, description: "a".repeat(1001) });
    expect(result.success).toBe(false);
  });
});