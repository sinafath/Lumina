import { describe, expect, it, vi, beforeEach } from "vitest";
import { Language } from "@/database/generated/prisma/client";

const mockEnforceIpRateLimit = vi.fn().mockResolvedValue(undefined);
vi.mock("@/database/lib/rate-limit/rate-limit-guard", () => ({
  enforceIpRateLimit: (...args: unknown[]) => mockEnforceIpRateLimit(...args),
}));

const mockListDestinationsFilterRepository = vi.fn().mockResolvedValue({
  cities: [],
  totalItems: 0,
  experienceCountByCity: new Map(),
  page: 1,
  pageSize: 10,
});
const mockListDestinationRegionsRepository = vi.fn().mockResolvedValue([]);
vi.mock("@/database/repositories", () => ({
  listDestinationsFilter: (...args: unknown[]) => mockListDestinationsFilterRepository(...args),
  listDestinationRegions: (...args: unknown[]) => mockListDestinationRegionsRepository(...args),
}));

import { listDestinationsFilter, listDestinationRegions, listDestinationsFromSearchParams } from "@/database/services/destination-service";

beforeEach(() => {
  vi.clearAllMocks();
  mockEnforceIpRateLimit.mockResolvedValue(undefined);
  mockListDestinationsFilterRepository.mockResolvedValue({
    cities: [],
    totalItems: 0,
    experienceCountByCity: new Map(),
    page: 1,
    pageSize: 10,
  });
});

describe("destination-service vulnerability 8: listDestinationsFromSearchParams oversized page", () => {
  it("rejects an oversized page number from search params", async () => {
    await expect(
      listDestinationsFromSearchParams(new URLSearchParams("page=1000000"), Language.en),
    ).rejects.toThrow();
  });
});

// --- happy paths and normal rules ---

describe("destination-service: listDestinationsFilter", () => {
  it("returns destinations and pagination", async () => {
    mockListDestinationsFilterRepository.mockResolvedValue({
      cities: [{ id: 1, translations: [{ name: "City" }], regionMemberships: [], locationRecords: [] }],
      totalItems: 1,
      experienceCountByCity: new Map([[1, 2]]),
      page: 1,
      pageSize: 10,
    });
    const result = await listDestinationsFilter({ pagination: { page: 1, pageSize: 10 }, language: Language.en });
    expect(result.destinations).toHaveLength(1);
    expect(result.pagination.totalItems).toBe(1);
  });

  it("throws on invalid args", async () => {
    await expect(listDestinationsFilter({ pagination: { page: 0, pageSize: 10 }, language: Language.en } as never)).rejects.toThrow();
  });
});

describe("destination-service: listDestinationRegions", () => {
  it("returns mapped regions", async () => {
    mockListDestinationRegionsRepository.mockResolvedValue([
      { slug: "asia", translations: [{ name: "Asia" }] },
    ]);
    const result = await listDestinationRegions(Language.en);
    expect(result).toEqual([{ slug: "asia", name: "Asia" }]);
  });
});

describe("destination-service: listDestinationsFromSearchParams", () => {
  it("returns filtered destinations for valid params", async () => {
    const result = await listDestinationsFromSearchParams(new URLSearchParams("page=1"), Language.en);
    expect(result).toBeDefined();
    expect(result.pagination).toBeDefined();
  });
});