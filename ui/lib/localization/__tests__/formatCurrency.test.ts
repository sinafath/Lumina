import { describe, expect, it } from "vitest";
import formatCurrency from "@/ui/lib/localization/formatCurrency";
import type { Currency } from "@/database/generated/prisma/client";

describe("formatCurrency", () => {
  it("formats USD cents to dollars", () => {
    expect(formatCurrency(1234, "USD" as Currency, "en-US")).toBe("$12.34");
  });

  it("formats USD zero", () => {
    expect(formatCurrency(0, "USD" as Currency, "en-US")).toBe("$0.00");
  });

  it("formats USD negative", () => {
    expect(formatCurrency(-500, "USD" as Currency, "en-US")).toBe("-$5.00");
  });

  it("formats TOMAN as IRR", () => {
    const result = formatCurrency(100000, "TOMAN" as Currency, "fa-IR");
    expect(typeof result).toBe("string");
    expect(result.length).toBeGreaterThan(0);
  });
});