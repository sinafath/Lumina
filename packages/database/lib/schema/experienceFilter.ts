import z from "zod";
import { Language } from "../../generated/prisma/enums";
 const MAX_PAGE_SIZE = 100;

const paginationSchema = z.object({
  page: z.number().int().positive().max(20).default(1),
  pageSize: z.number().int().positive().max(MAX_PAGE_SIZE).default(10),
});

const priceRange = ["0-50", "50-100", "100-150", "more-than-150"] as const

const priceRangeSchema = z.enum(priceRange);

 const listExperiencesFilterSchema = z
  .object({
    pagination: paginationSchema.default({
      page: 1,
      pageSize: 10,
    }),
    language: z.enum(Language),
    startDate: z.date().optional(),
    endDate: z.date().optional(),
    spotCount: z.number().int().nonnegative().max(20).optional(),
    cities: z.array(z.string().trim().min(1)).max(20).optional(),
    category: z.string().trim().min(1).max(20).optional(),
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

  type priceRangeType = typeof priceRange
  export {priceRange,listExperiencesFilterSchema, type priceRangeType}
  