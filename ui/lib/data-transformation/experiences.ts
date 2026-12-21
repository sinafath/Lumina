import { ListExperiencesFilterArgs } from "@/database/repositories/experience/experience-filters";
import { searchSchema } from "@/database/schema/searchSchema";
import { getLocalTimeZone } from "@internationalized/date";
import z from "zod";

export async function searchValuesToExperienceFilters(
  values: z.output<typeof searchSchema>,
) {
  const {
    dateRange: { start, end },
    guests: { adults, children },
    where: cities,
    category,
    price,
    page,
  } = values;
  return {
    pagination: { page: page ?? 1 },
    spotCount: children + adults,
    cities,
    category,
    price,
    startDate: start?.toDate(getLocalTimeZone()),
    endDate: end?.toDate(getLocalTimeZone()),
  }
}