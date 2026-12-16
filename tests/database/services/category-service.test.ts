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