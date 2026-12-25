import "server-only";
import { withObservability } from "../../lib/observability/with-observability";

import { z } from "zod";
import { listExperiencesFilter as listExperiencesFilterRepository } from "@/database/repositories";
import { listExperiencesFilterSchema } from "@/database/lib/schema/experienceFilter";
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

async function listExperiencesFilterImpl(
  args: ListExperiencesFilterArgs,
) {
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

export { type ListExperiencesFilterArgs };
export const listExperiencesFilter = withObservability(
  { module: "list-experiences-filter", operation: "listExperiencesFilter", layer: "service" },
  listExperiencesFilterImpl,
);

export default listExperiencesFilter;
