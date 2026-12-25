import { describe, expect, it, vi, beforeEach } from "vitest";

const mockCacheTag = vi.fn();
const mockRevalidateTag = vi.fn();
vi.mock("next/cache", () => ({
  cacheTag: (...args: unknown[]) => mockCacheTag(...args),
  revalidateTag: (...args: unknown[]) => mockRevalidateTag(...args),
}));

import {
  REPOSITORY_CACHE_TAGS,
  revalidateRepositoryCache,
} from "@/database/lib/cache/cache-tags";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("cache tags behavior", () => {
  it("exposes the expected repository cache tags", () => {
    expect(REPOSITORY_CACHE_TAGS).toEqual({
      experiences: "experiences",
      categories: "categories",
      cities: "cities",
    });
  });


  it("revalidates every requested repository tag", () => {
    revalidateRepositoryCache("experiences", "categories");

    expect(mockRevalidateTag).toHaveBeenCalledWith("experiences", "max");
    expect(mockRevalidateTag).toHaveBeenCalledWith("categories", "max");
  });
});
