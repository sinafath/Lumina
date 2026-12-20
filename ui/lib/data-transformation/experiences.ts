import { ListExperiencesFilterArgs } from "@/database/repositories/experience/experience-filters";
import { searchSchema } from "@/database/schema/searchSchema";
import { getLocalTimeZone } from "@internationalized/date";
import z from "zod";
import { getCurrentLocale } from "../i18n/dictionaries";

export async function searchValuesToExperienceFilters(
  values: z.output<typeof searchSchema>,
): Promise<ListExperiencesFilterArgs> {
  const {
    dateRange: { start, end },
    guests: { adults, children },
    where,
    category,
    price,
    page,
  } = values;
  const timeZone = getLocalTimeZone();
  return {
    pagination: { page: page ?? 1 },
    spotCount: children + adults,
    cities: where,
    category,
    price,
    language: await getCurrentLocale(),
    startDate: start?.toDate(timeZone),
    endDate: end?.toDate(timeZone),
  } as ListExperiencesFilterArgs;
}