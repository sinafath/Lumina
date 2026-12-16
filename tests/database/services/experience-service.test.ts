import { describe, expect, it, vi, beforeEach } from "vitest";
import { Language, Currency } from "@/database/generated/prisma/client";

const mockEnforceIpRateLimit = vi.fn().mockResolvedValue(undefined);
vi.mock("@/database/lib/rate-limit/rate-limit-guard", () => ({
  enforceIpRateLimit: (...args: unknown[]) => mockEnforceIpRateLimit(...args),
}));

const mockGetLatestExperiencesRepository = vi.fn().mockResolvedValue([]);
const mockGetSimilarExperiencesByCategoryRepository = vi.fn().mockResolvedValue([]);
const mockGetExperienceCardDataByIdRepository = vi.fn().mockResolvedValue({
  id: 1,
  slug: "exp",
  price: { amountCents: 1000, currency: "USD" },
  review: { count: 0, averageRating: 0 },
  image: { url: "", alt: "" },
  translation: { title: "Exp" },
});
const mockGetExperiencePageDataBySlugRepository = vi.fn().mockResolvedValue({
  id: 1,
  slug: "exp",
  images: [],
  reviews: [
    {
      id: 1,
      rating: 5,
      title: "t",
      body: "b",
      createdAt: new Date(),
      user: null,
    },
  ],
  location: { translations: [] },
  translations: [{ title: "Exp" }],
});
vi.mock("@/database/repositories", () => ({
  getExperienceCardDataBySlug: vi.fn(),
  getExperiencePageDataBySlug: (...args: unknown[]) => mockGetExperiencePageDataBySlugRepository(...args),
  getExperienceCardDataById: (...args: unknown[]) => mockGetExperienceCardDataByIdRepository(...args),
  getLatestExperiences: (...args: unknown[]) => mockGetLatestExperiencesRepository(...args),
  listExperienceSlugs: vi.fn(),
  getSimilarExperiencesByCategory: (...args: unknown[]) => mockGetSimilarExperiencesByCategoryRepository(...args),
  listExperiencesFilter: vi.fn(),
}));

vi.mock("@/database/lib/action-dictionaries", () => ({
  default: vi.fn().mockResolvedValue("en"),
}));

import {
  getLatestExperiences,
  getSimilarExperiencesByCategory,
  getExperienceCardDataById,
  getExperiencePageDataBySlug,
} from "@/database/services/experience-service";

beforeEach(() => {
  vi.clearAllMocks();
  mockEnforceIpRateLimit.mockResolvedValue(undefined);
  mockGetLatestExperiencesRepository.mockResolvedValue([]);
  mockGetSimilarExperiencesByCategoryRepository.mockResolvedValue([]);
  mockGetExperienceCardDataByIdRepository.mockResolvedValue({
    id: 1,
    slug: "exp",
    price: { amountCents: 1000, currency: "USD" },
    review: { count: 0, averageRating: 0 },
    image: { url: "", alt: "" },
    translation: { title: "Exp" },
  });
  mockGetExperiencePageDataBySlugRepository.mockResolvedValue({
    id: 1,
    slug: "exp",
    images: [],
    reviews: [
      {
        id: 1,
        rating: 5,
        title: "t",
        body: "b",
        createdAt: new Date(),
        user: null,
      },
    ],
    location: { translations: [] },
    translations: [{ title: "Exp" }],
  });
});

describe("experience-service vulnerability 9: getLatestExperiences unvalidated take", () => {
  it("rejects an oversized take value", async () => {
    await expect(getLatestExperiences(Language.en, 1000000)).rejects.toThrow();
  });
});

describe("experience-service vulnerability 10: getSimilarExperiencesByCategory unvalidated take", () => {
  it("rejects an oversized take value", async () => {
    await expect(
      getSimilarExperiencesByCategory("slug", Language.en, 1000000),
    ).rejects.toThrow();
  });
});

describe("experience-service vulnerability 11: getExperienceCardDataById missing rate limit", () => {
  it("applies a rate limit", async () => {
    await getExperienceCardDataById(1, Language.en);
    expect(mockEnforceIpRateLimit).toHaveBeenCalled();
  });
});

describe("experience-service vulnerability 12: getExperiencePageDataBySlug null review user", () => {
  it("handles a missing review user/profile without throwing", async () => {
    await expect(getExperiencePageDataBySlug("exp", Language.en)).resolves.toBeDefined();
  });
});