import "server-only";

import { z } from "zod";
import { enforceIpRateLimit, RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit";
import { listExperiencesFilter as listExperiencesFilterRepository } from "@/database/repositories";
import { listExperiencesFilterSchema } from "@/database/schema/experienceFilter";
import {
  buildAvailabilityFilter,
  buildCategoryFilter,
  buildCityFilter,
  buildLanguageFilter,
  buildPriceFilter
} from "@/database/repositories/experience/experience-filters";

type ListExperiencesFilterArgs = z.input<
  typeof listExperiencesFilterSchema
>;

async function listExperiencesFilter(
  args: ListExperiencesFilterArgs,
) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.listExperiencesFilter);
  const data = listExperiencesFilterSchema.parse(args)
  const {
    pagination: { page, pageSize },
    language,
    startDate,
    endDate,
    spotCount,
    cities,
    category,
    price,
  } = data;
  const filters = [
    { published: true },
    buildAvailabilityFilter({ startDate, endDate, spotCount }),
    buildCityFilter(cities),
    buildCategoryFilter(category),
    buildPriceFilter(price),
    buildLanguageFilter(language),
  ]
  const [experiences, totalItems] = await listExperiencesFilterRepository(
    filters,
    (page - 1) * pageSize,
    pageSize
  );

  const totalPages = Math.ceil(totalItems / pageSize);
  return {
    experiences,
    pagination: {
      page,
      pageSize,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
    language
  };
}

export { listExperiencesFilter, type ListExperiencesFilterArgs };
export default listExperiencesFilter;
