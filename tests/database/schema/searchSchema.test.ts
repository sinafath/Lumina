import { describe, expect, it } from "vitest";

import { searchSchema, experienceSchema, searchOutputSchema } from "@/database/lib/schema/searchSchema";
import { CalendarDate } from "@internationalized/date";

describe("schema vulnerabilities 13-15: searchSchema", () => {
  it("rejects too many where items", () => {
    const result = searchSchema.safeParse({
      where: Array.from({ length: 1000 }, (_, i) => `city-${i}`),
    });
    expect(result.success).toBe(false);
  });

  it("rejects overly long where items", () => {
    const result = searchSchema.safeParse({ where: ["a".repeat(10000)] });
    expect(result.success).toBe(false);
  });

  it("rejects an overly long experience value", () => {
    const result = searchSchema.safeParse({ experience: "a".repeat(10000) });
    expect(result.success).toBe(false);
  });

  it("rejects an overly long category value", () => {
    const result = searchSchema.safeParse({ category: "a".repeat(10000) });
    expect(result.success).toBe(false);
  });

  it("rejects a negative page number", () => {
    const result = searchSchema.safeParse({ page: -1 });
    expect(result.success).toBe(false);
  });

  it("rejects an overly large page number", () => {
    const result = searchSchema.safeParse({ page: 1000000 });
    expect(result.success).toBe(false);
  });
});

describe("searchSchema rules", () => {
  it("converts where string to array", () => {
    const result = searchSchema.safeParse({ where: "city" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.where).toEqual(["city"]);
  });
  it("rejects more than 10 where items", () => {
    const result = searchSchema.safeParse({ where: Array.from({ length: 11 }, (_, i) => `c${i}`) });
    expect(result.success).toBe(false);
  });
  it("rejects where item over 200 chars", () => {
    const result = searchSchema.safeParse({ where: ["a".repeat(201)] });
    expect(result.success).toBe(false);
  });
  it("defaults guests", () => {
    const result = searchSchema.safeParse({});
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.guests).toEqual({ adults: 0, children: 0 });
  });
  it("rejects guests over 9", () => {
    const result = searchSchema.safeParse({ guests: { adults: 10, children: 0 } });
    expect(result.success).toBe(false);
  });
  it("rejects negative guests", () => {
    const result = searchSchema.safeParse({ guests: { adults: -1, children: 0 } });
    expect(result.success).toBe(false);
  });
  it("accepts valid price enum", () => {
    const result = searchSchema.safeParse({ price: "0-50" });
    expect(result.success).toBe(true);
  });
  it("rejects invalid price enum", () => {
    const result = searchSchema.safeParse({ price: "999" });
    expect(result.success).toBe(false);
  });
  it("'none' category becomes undefined", () => {
    const result = searchSchema.safeParse({ category: "none" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.category).toBeUndefined();
  });
  it("empty category becomes undefined", () => {
    const result = searchSchema.safeParse({ category: "   " });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.category).toBeUndefined();
  });
  it("rejects reversed date range", () => {
    const result = searchSchema.safeParse({ from: "2024-02-01", to: "2024-01-01" });
    expect(result.success).toBe(false);
  });
  it("accepts valid date range", () => {
    const result = searchSchema.safeParse({ from: "2024-01-01", to: "2024-02-01" });
    expect(result.success).toBe(true);
  });
  it("rejects page 0", () => {
    const result = searchSchema.safeParse({ page: 0 });
    expect(result.success).toBe(false);
  });
  it("rejects page over 1000", () => {
    const result = searchSchema.safeParse({ page: 1001 });
    expect(result.success).toBe(false);
  });
});

describe("experienceSchema rules", () => {
  const valid = { from: "2024-01-01", to: "2024-02-01", guests: { adults: 1, children: 0 } };
  it("parses valid input", () => {
    const result = experienceSchema({ dateRangeRequired: "dr", guestsRequired: "g" }).safeParse(valid);
    expect(result.success).toBe(true);
  });
  it("requires date range", () => {
    const result = experienceSchema({ dateRangeRequired: "dr", guestsRequired: "g" }).safeParse({ guests: { adults: 1, children: 0 } });
    expect(result.success).toBe(false);
  });
  it("requires at least one guest", () => {
    const result = experienceSchema({ dateRangeRequired: "dr", guestsRequired: "g" }).safeParse({ from: "2024-01-01", to: "2024-02-01", guests: { adults: 0, children: 0 } });
    expect(result.success).toBe(false);
  });
});

describe("searchOutputSchema rules", () => {
  it("transforms CalendarDate and produces from/to strings", () => {
    const input = {
      where: ["city"],
      guests: { adults: 2, children: 1 },
      experience: "exp",
      category: "cat",
      price: "0-50",
      dateRange: { start: new CalendarDate(2024, 1, 1), end: new CalendarDate(2024, 2, 1) },
    };
    const result = searchOutputSchema.safeParse(input);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(typeof result.data.from).toBe("string");
      expect(typeof result.data.to).toBe("string");
      expect(result.data.a).toBe(2);
      expect(result.data.c).toBe(1);
    }
  });
});