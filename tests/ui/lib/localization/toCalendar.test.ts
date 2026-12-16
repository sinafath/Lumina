import { describe, expect, it } from "vitest";
import { parseDate } from "@internationalized/date";
import { toPersian, toGregorian } from "@/ui/lib/localization/toCalendar";

describe("toCalendar", () => {
  it("converts Gregorian to Persian", () => {
    const gregorian = parseDate("2026-01-01");
    const persian = toPersian(gregorian);
    expect(persian.calendar.identifier).toBe("persian");
  });

  it("converts Persian back to Gregorian", () => {
    const gregorian = parseDate("2026-01-01");
    const persian = toPersian(gregorian);
    const back = toGregorian(persian);
    expect(back.calendar.identifier).toBe("gregory");
  });

  it("round-trips a date", () => {
    const gregorian = parseDate("2026-06-15");
    const persian = toPersian(gregorian);
    const back = toGregorian(persian);
    expect(back.toString()).toBe(gregorian.toString());
  });
});