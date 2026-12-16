import { describe, expect, it } from "vitest";
import formatRelativeTime from "@/ui/lib/localization/formatRelativeTime";

describe("formatRelativeTime", () => {
  it("shows future minutes", () => {
    const date = new Date(Date.now() + 5.5 * 60 * 1000);
    expect(formatRelativeTime(date, "en")).toMatch(/in 5 minutes/);
  });

  it("shows past hours", () => {
    const date = new Date(Date.now() - 2.5 * 60 * 60 * 1000);
    expect(formatRelativeTime(date, "en")).toMatch(/2 hours ago/);
  });

  it("shows seconds when under a minute", () => {
    const date = new Date(Date.now() - 30 * 1000);
    expect(formatRelativeTime(date, "en")).toMatch(/second/);
  });

  it("shows years for far future", () => {
    const date = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);
    expect(formatRelativeTime(date, "en")).toMatch(/year/);
  });

  it("throws on invalid date", () => {
    const date = new Date(NaN);
    expect(() => formatRelativeTime(date, "en")).toThrow(RangeError);
  });
});