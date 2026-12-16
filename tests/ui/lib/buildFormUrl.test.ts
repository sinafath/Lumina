import { describe, expect, it } from "vitest";
import buildFormUrl from "@/ui/components/Form/buildFormUrl";

describe("buildFormUrl vulnerabilities", () => {
  it("rejects nested object values", () => {
    expect(() =>
      buildFormUrl("/search", { filter: { city: "x" } }),
    ).toThrow();
  });

  it("rejects array values with mixed types", () => {
    expect(() =>
      buildFormUrl("/search", { tags: ["a", 1] as never }),
    ).toThrow();
  });
});