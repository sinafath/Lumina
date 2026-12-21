import "server-only";

import { z } from "zod";
import { Language } from "@/database/generated/prisma/client";
import searchParamsToValues from "@/database/lib/searchParamsToValues";
import { RATE_LIMIT_POLICIES, enforceIpRateLimit } from "@/database/lib/rate-limit";
import destinationsSchema from "@/database/schema/destinationsSchema";
import {
  listDestinationsFilter as listDestinationsFilterRepository,
  listDestinationRegions as listDestinationRegionsRepository,
} from "@/database/repositories";
import {
  destinationRegionsTransformation,
  destinationsFilterTransformation,
} from "@/ui/lib/data-transformation/destinations";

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

export async function listDestinationsFilter(args: ListDestinationsFilterArgs) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.listDestinationsFilter);
  const result = await listDestinationsFilterRepository(
    destinationFilterSchema.parse(args),
  );
  return destinationsFilterTransformation(result);
}

export async function listDestinationRegions(language: Language) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.listDestinationRegions);
  const regions = await listDestinationRegionsRepository(language);
  return destinationRegionsTransformation(regions);
}

export async function listDestinationsFromSearchParams(
  searchParams: URLSearchParams | NextSearchParams,
  language: Language,
) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.listDestinationsFromSearchParams);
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