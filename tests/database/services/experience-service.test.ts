import { describe, expect, it, vi, beforeEach } from "vitest";
import { Language, Currency } from "@/database/generated/prisma/client";

const mockEnforceIpRateLimit = vi.fn().mockResolvedValue(undefined);
vi.mock("@/database/lib/rate-limit/rate-limit-guard", () => ({
  enforceIpRateLimit: (...args: unknown[]) => mockEnforceIpRateLimit(...args),
}));

const mockGetLatestExperiencesRepository = vi.fn().mockResolvedValue([]);
const mockGetSimilarExperiencesByCategoryRepository = vi.fn().mockResolvedValue([]);
const mockGetExperienceCardDataBySlugRepository = vi.fn();
const mockListExperiencesFilterRepository = vi.fn();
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
  getExperienceCardDataBySlug: (...args: unknown[]) => mockGetExperienceCardDataBySlugRepository(...args),
  getExperiencePageDataBySlug: (...args: unknown[]) => mockGetExperiencePageDataBySlugRepository(...args),
  getExperienceCardDataById: (...args: unknown[]) => mockGetExperienceCardDataByIdRepository(...args),
  getLatestExperiences: (...args: unknown[]) => mockGetLatestExperiencesRepository(...args),
  listExperienceSlugs: vi.fn(),
  getSimilarExperiencesByCategory: (...args: unknown[]) => mockGetSimilarExperiencesByCategoryRepository(...args),
  listExperiencesFilter: (...args: unknown[]) => mockListExperiencesFilterRepository(...args),
}));

vi.mock("@/database/lib/action-dictionaries", () => ({
  default: vi.fn().mockResolvedValue("en"),
}));

import {
  getLatestExperiences,
  getSimilarExperiencesByCategory,
  getExperienceCardDataById,
  getExperienceCardDataBySlug,
  getExperiencePageDataBySlug,
  listExperiencesFilter,
  searchValuesToExperienceFilters,
  listExperiencesFromSearchParams,
} from "@/database/services/experience-service";

beforeEach(() => {
  vi.clearAllMocks();
  mockEnforceIpRateLimit.mockResolvedValue(undefined);
  mockGetLatestExperiencesRepository.mockResolvedValue([]);
  mockGetSimilarExperiencesByCategoryRepository.mockResolvedValue([]);
  mockGetExperienceCardDataBySlugRepository.mockResolvedValue({
    id: 1,
    slug: "exp",
    price: { amountCents: 1000, currency: "USD" },
    translation: { title: "Exp" },
    city: { name: "City" },
    location: { translations: [] },
    images: [{ url: "img.png" }],
    reviews: [],
    _count: { reviews: 0 },
  });
  mockListExperiencesFilterRepository.mockResolvedValue({ experiences: [], pagination: { page: 1, pageSize: 10, totalItems: 0, totalPages: 0 } });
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

// --- happy paths and normal rules ---

describe("experience-service: getExperienceCardDataBySlug", () => {
  it("returns formatted data for existing experience", async () => {
    const result = await getExperienceCardDataBySlug("exp", Language.en);
    expect(result).not.toBeNull();
    expect(result?.slug).toBe("exp");
    expect(result?.formattedPrice).toBe("$10.00");
  });

  it("returns null when experience is missing", async () => {
    mockGetExperienceCardDataBySlugRepository.mockResolvedValue(null);
    const result = await getExperienceCardDataBySlug("missing", Language.en);
    expect(result).toBeNull();
  });
});

describe("experience-service: getExperienceCardDataById", () => {
  it("returns formatted data for existing experience", async () => {
    const result = await getExperienceCardDataById(1, Language.en);
    expect((result as unknown as { id: number }).id).toBe(1);
    expect(result.formattedPrice).toBe("$10.00");
  });

  it("throws when experience is missing", async () => {
    mockGetExperienceCardDataByIdRepository.mockResolvedValue(null);
    await expect(getExperienceCardDataById(999, Language.en)).rejects.toThrow("Experience 999 not found");
  });
});

describe("experience-service: getExperiencePageDataBySlug", () => {
  it("returns page data for existing experience", async () => {
    const result = await getExperiencePageDataBySlug("exp", Language.en);
    expect(result).not.toBeNull();
    expect(result?.slug).toBe("exp");
  });

  it("returns null when experience is missing", async () => {
    mockGetExperiencePageDataBySlugRepository.mockResolvedValue(null);
    const result = await getExperiencePageDataBySlug("missing", Language.en);
    expect(result).toBeNull();
  });
});

describe("experience-service: getLatestExperiences", () => {
  it("returns empty list", async () => {
    const result = await getLatestExperiences(Language.en, 4);
    expect(result).toEqual([]);
  });

  it("rejects invalid take", async () => {
    await expect(getLatestExperiences(Language.en, 0)).rejects.toThrow("Invalid take value");
  });
});

describe("experience-service: getSimilarExperiencesByCategory", () => {
  it("returns empty list", async () => {
    const result = await getSimilarExperiencesByCategory("slug", Language.en, 2);
    expect(result).toEqual([]);
  });

  it("rejects invalid take", async () => {
    await expect(getSimilarExperiencesByCategory("slug", Language.en, 0)).rejects.toThrow("Invalid take value");
  });
});

describe("experience-service: listExperiencesFilter", () => {
  it("validates and delegates to repository", async () => {
    const result = await listExperiencesFilter({ pagination: { page: 1, pageSize: 5 }, language: Language.en });
    expect(result).toBeDefined();
    expect(mockListExperiencesFilterRepository).toHaveBeenCalled();
  });
});

describe("experience-service: searchValuesToExperienceFilters", () => {
  it("transforms search values into filters", async () => {
    const values = {
      where: ["city"],
      guests: { adults: 2, children: 1 },
      experience: "exp",
      category: "cat",
      price: "0-50" as const,
      page: 2,
      dateRange: { start: new (await import("@internationalized/date")).CalendarDate(2024, 1, 1), end: new (await import("@internationalized/date")).CalendarDate(2024, 2, 1) },
    };
    const result = await searchValuesToExperienceFilters(values as never);
    expect(result.spotCount).toBe(3);
    expect(result.cities).toEqual(["city"]);
    expect(result.category).toBe("cat");
    expect(result.price).toBe("0-50");
  });
});

describe("experience-service: listExperiencesFromSearchParams", () => {
  it("delegates to listExperiencesFilter", async () => {
    const result = await listExperiencesFromSearchParams(new URLSearchParams("experience=exp"));
    expect(result).toBeDefined();
  });
});