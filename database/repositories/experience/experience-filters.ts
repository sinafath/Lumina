import "server-only";

import prisma from "../../prisma/prisma";
import { z } from "zod";
import { Language, Prisma } from "@/database/generated/prisma/client";

const MAX_PAGE_SIZE = 100;
const priceRangeSchema = z.enum(["0-50", "50-100", "100-150", "more-than-150"]);

const paginationSchema = z.object({
  page: z.number().int().positive().max(Number.MAX_SAFE_INTEGER).default(1),
  pageSize: z.number().int().positive().max(MAX_PAGE_SIZE).default(10),
});

const listExperiencesFilterSchema = z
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

type ListExperiencesFilterArgs = z.input<
  typeof listExperiencesFilterSchema
>;

function buildAvailabilityFilter({
  startDate,
  endDate,
  spotCount,
}: Pick<
  z.output<typeof listExperiencesFilterSchema>,
  "startDate" | "endDate" | "spotCount"
>): Prisma.ExperienceWhereInput | undefined {
  if (!startDate && !endDate && spotCount === undefined) return undefined;
  
  return {
    availability: {
      some: {
        ...(startDate && { endDate: { gte: startDate } }),
        ...(endDate && { startDate: { lte: endDate } }),
        ...(spotCount !== undefined && { spotCount: { gte: spotCount } }),
      },
    },
  };
}

function buildCityFilter(
  cities?: string[],
): Prisma.ExperienceWhereInput | undefined {
  if (!cities?.length) return undefined;

  return {
    location: {
      is: {
        translations: {
          some: {
            city: {
              is: {
                translations: {
                  some: {
                    OR: cities.map((city) => ({
                      name: { contains: city, mode: "insensitive" },
                    })),
                  },
                },
              },
            },
          },
        },
      },
    },
  };
}

function buildLanguageFilter(
  language: Language,
): Prisma.ExperienceWhereInput {
  return { translations: { some: { language } } };
}

function buildCategoryFilter(
  category?: string,
): Prisma.ExperienceWhereInput | undefined {
  if (category === undefined) return undefined;

  return {
    categories: {
      some: {
        OR: [
          { slug: category },
          {
            translations: {
              some: { language: "en", name: category },
            },
          },
        ],
      },
    },
  };
}

function buildPriceFilter(
  price?: z.output<typeof priceRangeSchema>,
): Prisma.ExperienceWhereInput | undefined {
  if (!price) return undefined;

  const amountCents = {
    "0-50": { gte: 0, lte: 5_000 },
    "50-100": { gt: 5_000, lte: 10_000 },
    "100-150": { gt: 10_000, lte: 15_000 },
    "more-than-150": { gt: 15_000 },
  }[price];

  return { prices: { some: { amountCents } } };
}

export async function listExperiencesFilter(
  args: ListExperiencesFilterArgs,
) {
  const {
    pagination: { page, pageSize },
    language,
    startDate,
    endDate,
    spotCount,
    cities,
    category,
    price,
  } = listExperiencesFilterSchema.parse(args);
  const skip = (page - 1) * pageSize;
  const filters = [
    buildAvailabilityFilter({ startDate, endDate, spotCount }),
    buildCityFilter(cities),
    buildCategoryFilter(category),
    buildPriceFilter(price),
    buildLanguageFilter(language),
  ].filter(
    (filter): filter is Prisma.ExperienceWhereInput =>
      filter !== undefined,
  );

  const where: Prisma.ExperienceWhereInput | undefined =
    filters.length ? { AND: filters } : undefined;

  const [experiences, totalItems] = await prisma.$transaction([
    prisma.experience.findMany({
      where,
      skip,
      take: pageSize,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],

    }),
    prisma.experience.count({ where }),
  ]);


  const totalPages = Math.ceil(totalItems / pageSize);

  return {
    experiences: experiences,
    pagination: {
      page,
      pageSize,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
}
