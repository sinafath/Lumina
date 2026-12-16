import { describe, expect, it, vi, beforeEach } from "vitest";

const mockCacheTag = vi.fn();
const mockRevalidateTag = vi.fn();
vi.mock("next/cache", () => ({
  cacheTag: (...args: unknown[]) => mockCacheTag(...args),
  revalidateTag: (...args: unknown[]) => mockRevalidateTag(...args),
}));

import {
  REPOSITORY_CACHE_TAGS,
  cacheExperiencesById,
  revalidateExperiencesById,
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

  it("creates an experience cache tag by id", () => {
    cacheExperiencesById(42);

    expect(mockCacheTag).toHaveBeenCalledWith("experiences-42");
  });

  it("revalidates an experience cache tag by id", () => {
    revalidateExperiencesById(42);

    expect(mockRevalidateTag).toHaveBeenCalledWith("experiences-42", "max");
  });

  it("revalidates every requested repository tag", () => {
    revalidateRepositoryCache("experiences", "categories");

    expect(mockRevalidateTag).toHaveBeenCalledWith("experiences", "max");
    expect(mockRevalidateTag).toHaveBeenCalledWith("categories", "max");
  });
});
