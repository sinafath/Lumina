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

    expect(
      searchParamsToValues({ page: "2" }, schema),
    ).toEqual({ page: 2 });
  });
});

describe("searchParamsToValues fallback", () => {
  it("throws on invalid input instead of returning {}", () => {
    const schema = z.object({ page: z.number() });
    expect(() => searchParamsToValues({ page: "abc" } as never, schema)).toThrow();
  });
});
