import { describe, expect, it, vi, beforeEach } from "vitest";
import { Language } from "@/database/generated/prisma/client";

const mockEnforceIpRateLimit = vi.fn().mockResolvedValue(undefined);
vi.mock("@/database/lib/rate-limit/rate-limit-guard", () => ({
  enforceIpRateLimit: (...args: unknown[]) => mockEnforceIpRateLimit(...args),
}));

const mockGetFeaturedCategoriesRepository = vi.fn().mockResolvedValue([]);
vi.mock("@/database/repositories", () => ({
  getFeaturedCategories: (...args: unknown[]) => mockGetFeaturedCategoriesRepository(...args),
}));

import { getFeaturedCategories } from "@/database/services/category-service";

beforeEach(() => {
  vi.clearAllMocks();
  mockEnforceIpRateLimit.mockResolvedValue(undefined);
  mockGetFeaturedCategoriesRepository.mockResolvedValue([]);
});

describe("category-service vulnerability 15: getFeaturedCategories unvalidated take", () => {
  it("rejects an oversized take value", async () => {
    await expect(getFeaturedCategories(Language.en, 1000000)).rejects.toThrow();
  });
});

// --- happy paths and normal rules ---

describe("category-service: getFeaturedCategories", () => {
  it("returns mapped categories for a valid take", async () => {
    mockGetFeaturedCategoriesRepository.mockResolvedValue([
      { id: 1, slug: "cat", translations: [{ name: "Category" }], images: [{ url: "img.png" }] },
    ]);
    const result = await getFeaturedCategories(Language.en, 4);
    expect(result).toEqual([{ id: 1, slug: "cat", title: "Category", image: "img.png" }]);
  });

  it("rejects take of 0", async () => {
    await expect(getFeaturedCategories(Language.en, 0)).rejects.toThrow("Invalid take value");
  });

  it("rejects non-integer take", async () => {
    await expect(getFeaturedCategories(Language.en, 2.5)).rejects.toThrow("Invalid take value");
  });

  it("propagates rate-limit errors", async () => {
    mockEnforceIpRateLimit.mockRejectedValue(new Error("Too many requests"));
    await expect(getFeaturedCategories(Language.en, 4)).rejects.toThrow("Too many requests");
  });
});