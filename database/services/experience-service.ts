import "server-only";

import { z } from "zod";
import qs from "qs";
import { Language } from "@/database/generated/prisma/client";
import { getLocalTimeZone } from "@internationalized/date";
import { getCurrentLocale } from "@/ui/lib/i18n/dictionaries";
import { searchSchema } from "@/ui/features/Forms/schema/searchSchema";
import { listExperiencesFilter as listExperiencesFilterRepository } from "@/database/repositories";

type NextSearchParams = Record<
  string,
  string | string[] | undefined
>;

const MAX_PAGE_SIZE = 100;
const priceRangeSchema = z.enum(["0-50", "50-100", "100-150", "more-than-150"]);

const paginationSchema = z.object({
  page: z.number().int().positive().max(Number.MAX_SAFE_INTEGER).default(1),
  pageSize: z.number().int().positive().max(MAX_PAGE_SIZE).default(10),
});

export const listExperiencesFilterSchema = z
  .object({
    pagination: paginationSchema.default({
      page: 1,
      pageSize: 10,
    }),
    language: z.enum(Language),
    startDate: z.date().optional(),
    endDate: z.date().optional(),
    spotCount: z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER).optional(),
    cities: z.array(z.string().trim().min(1)).optional(),
    category: z.string().trim().min(1).optional(),
    price: priceRangeSchema.optional(),
  })
  .refine(
    ({ startDate, endDate }) =>
      !startDate || !endDate || startDate <= endDate,
    {
      message: "startDate must be before or equal to endDate.",
      path: ["endDate"],
    },
  );

export type ListExperiencesFilterArgs = z.input<
  typeof listExperiencesFilterSchema
>;

export function searchParamsToValues<
  TSchema extends z.ZodType<any, any, any>,
  TValues extends Record<string, any> = z.output<TSchema> & Record<string, any>
>(
  searchParams: URLSearchParams | NextSearchParams,
  schema: TSchema,
): TValues {
  const parsed = qs.parse(
    searchParams instanceof URLSearchParams
      ? searchParams.toString()
      : new URLSearchParams(
        Object.entries(searchParams).flatMap(([key, value]) =>
          value === undefined
            ? []
            : Array.isArray(value)
              ? value.map((item) => [key, item] as [string, string])
              : [[key, value] as [string, string]],
        ),
      ).toString(),
    { ignoreQueryPrefix: true },
  );
  const result = schema.safeParse(parsed);
  if (result.success) {
    return result.data as TValues;
  }

  const defaults = schema.safeParse({});
  if (defaults.success) {
    return defaults.data as TValues;
  }

  return {} as TValues;
}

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
  } = values as any;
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

export async function listExperiencesFilter(
  args: ListExperiencesFilterArgs,
) {
  const validated = listExperiencesFilterSchema.parse(args);
  return listExperiencesFilterRepository(validated);
}

export async function listExperiencesFromSearchParams(
  searchParams: URLSearchParams | NextSearchParams,
) {
  return listExperiencesFilter(await searchValuesToExperienceFilters(searchParamsToValues(searchParams,
     searchSchema)));
}


export default listExperiencesFilter;