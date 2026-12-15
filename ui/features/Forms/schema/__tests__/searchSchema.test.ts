import { describe, expect, it } from "vitest";
import { searchSchema } from "@/ui/features/Forms/schema/searchSchema";

describe("searchSchema", () => {
  it("parses valid full input", () => {
    const result = searchSchema.safeParse({
      where: ["Tehran"],
      guests: { adults: 2, children: 1 },
      from: "2026-01-01",
      to: "2026-01-05",
      category: "adventure",
      price: "0-50",
      page: 2,
    });
    expect(result.success).toBe(true);
  });

  it("fails when end date is before start date", () => {
    const result = searchSchema.safeParse({
      from: "2026-01-10",
      to: "2026-01-01",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((i) => i.path.join("."));
      expect(paths.some((p) => p.includes("end"))).toBe(true);
    }
  });

  it("defaults guests when omitted", () => {
    const result = searchSchema.safeParse({});
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.guests).toEqual({ adults: 0, children: 0 });
    }
  });

  it("keeps a where array", () => {
    const result = searchSchema.safeParse({
      where: ["Tehran", "Shiraz"],
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.where).toEqual(["Tehran", "Shiraz"]);
    }
  });
});