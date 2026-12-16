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

import { listDestinationsFromSearchParams } from "@/database/services/destination-service";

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