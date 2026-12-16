import { describe, expect, it } from "vitest";
import toPersianNumerals from "@/ui/lib/localization/toPersianNumerals";

describe("toPersianNumerals", () => {
  it("converts a number", () => {
    expect(toPersianNumerals(1234)).toBe("۱۲۳۴");
  });

  it("converts a string", () => {
    expect(toPersianNumerals("42")).toBe("۴۲");
  });

  it("converts zero", () => {
    expect(toPersianNumerals(0)).toBe("۰");
  });

  it("converts a large number", () => {
    expect(toPersianNumerals(1000000)).toBe("۱۰۰۰۰۰۰");
  });

  it("documents NaN behavior", () => {
    expect(toPersianNumerals("abc")).toBe("ناعدد");
  });
});