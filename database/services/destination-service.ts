import "server-only";

import { z } from "zod";
import { Language } from "@/database/generated/prisma/client";
import { RATE_LIMIT_POLICIES, enforceIpRateLimit } from "@/database/lib/rate-limit";
import {
  listDestinationsFilter as listDestinationsFilterRepository,
  listDestinationRegions as listDestinationRegionsRepository,
} from "@/database/repositories";

const MAX_DESTINATION_PAGE_SIZE = 100;
const destinationFilterSchema = z.object({
  pagination: z
    .object({
      page: z.number().int().positive().max(Number.MAX_SAFE_INTEGER).default(1),
      pageSize: z
        .number()
        .int()
        .positive()
        .max(MAX_DESTINATION_PAGE_SIZE)
        .default(10),
    })
    .default({ page: 1, pageSize: 10 }),
  language: z.enum(Language),
  where: z.string().trim().min(1).max(10).optional(),
  region: z.string().trim().min(1).max(10).optional(),
});

export { destinationFilterSchema };

export type ListDestinationsFilterArgs = z.input<typeof destinationFilterSchema>;

export async function listDestinationsFilter(args: ListDestinationsFilterArgs) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.listDestinationsFilter);
  const { cities, experienceCountByCity, page, pageSize,
    totalItems } = await listDestinationsFilterRepository(
      destinationFilterSchema.parse(args),
    );
  const totalPages = Math.ceil(totalItems / pageSize)
  return {
    destinations: cities.map(({ id, locationRecords, regionMemberships,
      translations: [{ name }] }) => {
      const [coverImage] = locationRecords.flatMap(({ experiences }) =>
        experiences.map(({ coverImage }) => coverImage).filter(Boolean)
      );
      return {
        id,
        name,
        regions: regionMemberships.map(({ region: { slug, translations: [{ name }] } }) => ({
          slug,
          name,
        })),
        experienceCount: experienceCountByCity.get(id) ?? 0,
        coverImage,
      }
    }),
    pagination: {
      page,
      pageSize,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  }
}

export async function listDestinationRegions(language: Language) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.listDestinationRegions);
  const regions = await listDestinationRegionsRepository(language);
  return regions.flatMap(({ translations: [{ name }], slug }) => [{ slug, name }]);
}



export default listDestinationsFilter;