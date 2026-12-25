import { describe, expect, it } from "vitest";

import destinationsSchema from "@/database/lib/schema/destinationsSchema";

describe("schema vulnerabilities 11-12: destinationsSchema", () => {
  it("rejects an overly long where filter", () => {
    const result = destinationsSchema.safeParse({ where: "a".repeat(10000) });
    expect(result.success).toBe(false);
  });

  it("rejects an overly long region filter", () => {
    const result = destinationsSchema.safeParse({ region: "a".repeat(10000) });
    expect(result.success).toBe(false);
  });

  it("rejects an overly large page number", () => {
    const result = destinationsSchema.safeParse({ page: 1000000 });
    expect(result.success).toBe(false);
  });

  it("rejects a negative page number", () => {
    const result = destinationsSchema.safeParse({ page: -1 });
    expect(result.success).toBe(false);
  });
});

describe("destinationsSchema rules", () => {
  it("parses valid where/region/page", () => {
    const result = destinationsSchema.safeParse({ where: "city", region: "asia", page: 2 });
    expect(result.success).toBe(true);
  });
  it("array preprocess takes first item", () => {
    const result = destinationsSchema.safeParse({ where: ["first", "second"] });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.where).toBe("first");
  });
  it("'none' becomes undefined", () => {
    const result = destinationsSchema.safeParse({ where: "none", region: "none" });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.where).toBeUndefined();
      expect(result.data.region).toBeUndefined();
    }
  });
  it("page optional", () => {
    const result = destinationsSchema.safeParse({});
    expect(result.success).toBe(true);
  });
  it("rejects page 0", () => {
    const result = destinationsSchema.safeParse({ page: 0 });
    expect(result.success).toBe(false);
  });
  it("rejects page over 1000", () => {
    const result = destinationsSchema.safeParse({ page: 1001 });
    expect(result.success).toBe(false);
  });
  it("rejects filter over 200 chars", () => {
    const result = destinationsSchema.safeParse({ where: "a".repeat(201) });
    expect(result.success).toBe(false);
  });
});