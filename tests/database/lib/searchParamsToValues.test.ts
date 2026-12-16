import { describe, expect, it } from "vitest";
import { z } from "zod";

import searchParamsToValues from "@/database/lib/searchParamsToValues";

describe("search params to values behavior", () => {
  it("returns parsed values for valid URLSearchParams", () => {
    const schema = z.object({ page: z.coerce.number() });

    expect(searchParamsToValues(new URLSearchParams("page=2"), schema)).toEqual({
      page: 2,
    });
  });

  it("returns parsed values for a search params object", () => {
    const schema = z.object({ page: z.coerce.number() });

    expect(searchParamsToValues({ page: "2" }, schema)).toEqual({ page: 2 });
  });

  it("parses repeated URLSearchParams values as an array", () => {
    const schema = z.object({ tag: z.array(z.string()) });

    expect(
      searchParamsToValues(
        new URLSearchParams("tag=beach&tag=hotel"),
        schema,
      ),
    ).toEqual({ tag: ["beach", "hotel"] });
  });

  it("parses array values from a search params object", () => {
    const schema = z.object({ tag: z.array(z.string()) });

    expect(
      searchParamsToValues({ tag: ["beach", "hotel"] }, schema),
    ).toEqual({ tag: ["beach", "hotel"] });
  });

  it("omits undefined values", () => {
    const schema = z.object({ page: z.coerce.number().optional() });

    expect(searchParamsToValues({ page: undefined }, schema)).toEqual({});
  });
});

describe("searchParamsToValues fallback", () => {
  it("throws the exact error for invalid input", () => {
    const schema = z.object({ page: z.number() });

    expect(() =>
      searchParamsToValues({ page: "abc" }, schema),
    ).toThrow("Invalid search params");
  });
});