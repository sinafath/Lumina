import { Language } from "@/database/generated/prisma/enums";
import searchParamsToValues from "@/shared/search-params";
import { listDestinationsFilter } from "@/database/services";
import { NextSearchParams } from "./NextSearchParams";
import destinationsSchema from "@/database/lib/schema/destinationsSchema";

export async function listDestinationsFromSearchParams(
  searchParams: URLSearchParams | NextSearchParams,
  language: Language,
) {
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