import searchParamsToValues from "@/database/lib/searchParamsToValues";
import { listExperiencesFilter, ListExperiencesFilterArgs } from "@/database/services";
import { getLocalTimeZone } from "@internationalized/date";
import { getCurrentLocale } from "../i18n/dictionaries";
import { searchSchema } from "@/database/schema/searchSchema";
import z from "zod";

type NextSearchParams = Record<
  string,
  string | string[] | undefined
>;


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

export async function listExperiencesFromSearchParams(
  searchParams: URLSearchParams | NextSearchParams,
) {
  return listExperiencesFilter(await searchValuesToExperienceFilters(searchParamsToValues(searchParams,
     searchSchema)));
}