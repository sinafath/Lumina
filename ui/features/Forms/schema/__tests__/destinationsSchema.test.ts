import { describe, expect, it } from "vitest";
import destinationsSchema from "@/ui/features/Forms/schema/destinationsSchema";

describe("destinationsSchema", () => {
  it("fails when page is zero", () => {
    const result = destinationsSchema.safeParse({ page: 0 });
    expect(result.success).toBe(false);
  });

  it("fails when page is negative", () => {
    const result = destinationsSchema.safeParse({ page: -1 });
    expect(result.success).toBe(false);
  });

  it("converts 'none' where to undefined", () => {
    const result = destinationsSchema.safeParse({ where: "none" });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.where).toBeUndefined();
    }
  });

  it("keeps first element of where array", () => {
    const result = destinationsSchema.safeParse({
      where: ["Tehran", "Shiraz"],
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.where).toBe("Tehran");
    }
  });
});