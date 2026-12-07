import { getLocalTimeZone } from "@internationalized/date";
import z from "zod";
import { getCurrentLocale } from "@/ui/lib/i18n/dictionaries";
import { searchSchema } from "@/ui/features/Forms/schema/searchSchema";

export default async function searchValuesToExperienceFilters({
  dateRange: { start, end },
  guests: { adults, children },
  where,
  category,
  price,
  page,
}: z.output<typeof searchSchema>) {
  const timeZone = getLocalTimeZone();

  return {
    pagination: { page },
    spotCount: children + adults,
    cities: where,
    category,
    price,
    language: await getCurrentLocale(),
    startDate: start?.toDate(timeZone),
    endDate: end?.toDate(timeZone),
  };
}
