import "server-only";

import { z } from "zod";
import { Language } from "@/database/generated/prisma/client";
import searchParamsToValues from "@/database/lib/searchParamsToValues";
import { checkIpRateLimit } from "@/database/lib/rate-limit";
import destinationsSchema from "@/database/schema/destinationsSchema";
import {
  listDestinationsFilter as listDestinationsFilterRepository,
  listDestinationRegions as listDestinationRegionsRepository,
} from "@/database/repositories";

type NextSearchParams = Record<string, string | string[] | undefined>;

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
  where: z.string().trim().min(1).optional(),
  region: z.string().trim().min(1).optional(),
});

export { destinationFilterSchema };

export type ListDestinationsFilterArgs = z.input<typeof destinationFilterSchema>;

async function enforceIpRateLimit(scope: string) {
  const rateLimit = await checkIpRateLimit(scope, 60, 60 * 1000);
  if (!rateLimit.ok) {
    throw new Error("Too many requests. Please try again later.");
  }
}

export async function listDestinationsFilter(args: ListDestinationsFilterArgs) {
  await enforceIpRateLimit("list-destinations-filter");
  const validated = destinationFilterSchema.parse(args);
  const { cities, totalItems, experienceCountByCity, page, pageSize } =
    await listDestinationsFilterRepository({
      pagination: validated.pagination,
      language: validated.language,
      where: validated.where,
      region: validated.region,
    });

  const totalPages = Math.ceil(totalItems / pageSize);

  return {
    destinations: cities.map((city) => ({
      id: city.id,
      name: city.translations[0]?.name ?? "",
      regions: city.regionMemberships.flatMap(
        ({ region }) =>
          region.translations[0]
            ? [{ slug: region.slug, name: region.translations[0].name }]
            : [],
      ),
      experienceCount: experienceCountByCity.get(city.id) ?? 0,
      image:
        city.locationRecords
          .flatMap((location) => location.experiences)
          .flatMap((experience) => experience.images)[0] ?? {
          url: "",
          alt: null,
        },
    })),
    pagination: {
      page,
      pageSize,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
}

export async function listDestinationRegions(language: Language) {
  await enforceIpRateLimit("list-destination-regions");
  const regions = await listDestinationRegionsRepository(language);
  return regions.flatMap((region) =>
    region.translations[0]
      ? [{ slug: region.slug, name: region.translations[0].name }]
      : [],
  );
}

export async function listDestinationsFromSearchParams(
  searchParams: URLSearchParams | NextSearchParams,
  language: Language,
) {
  await enforceIpRateLimit("list-destinations-from-search-params");
  const { where, region, page = 1 } = searchParamsToValues(
    searchParams,
    destinationsSchema,
  );
  return listDestinationsFilter({
    pagination: { page },
    language,
    where,
    region,
  });
}


export default listDestinationsFilter;