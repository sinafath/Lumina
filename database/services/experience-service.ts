import "server-only";

import { z } from "zod";
import { Language } from "@/database/generated/prisma/client";
import { listExperiencesFilter as listExperiencesFilterRepository } from "@/database/repositories";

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

export async function listExperiencesFilter(
  args: ListExperiencesFilterArgs,
) {
  const validated = listExperiencesFilterSchema.parse(args);
  return listExperiencesFilterRepository(validated);
}


export default listExperiencesFilter;