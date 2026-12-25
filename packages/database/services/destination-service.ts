import "server-only";
import { withObservability } from "../lib/observability/with-observability";

import { z } from "zod";
import { Language } from "@/database/generated/prisma/client";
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

async function listDestinationsFilterImpl (args: ListDestinationsFilterArgs) {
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

async function listDestinationRegionsImpl (language: Language) {
  const regions = await listDestinationRegionsRepository(language);
  return regions.flatMap(({ translations: [{ name }], slug }) => [{ slug, name }]);
}



export const listDestinationsFilter = withObservability(
  { module: "destination-service", operation: "listDestinationsFilter", layer: "service" },
  listDestinationsFilterImpl,
);

export const listDestinationRegions = withObservability(
  { module: "destination-service", operation: "listDestinationRegions", layer: "service" },
  listDestinationRegionsImpl,
);

export default listDestinationsFilter;
