import "server-only";

import prisma from "../../prisma/prisma";
import { Language, Prisma } from "@/database/generated/prisma/client";

type PriceRange = "0-50" | "50-100" | "100-150" | "more-than-150";

export type ListExperiencesFilterArgs = {
  pagination: { page: number; pageSize: number };
  language: Language;
  startDate?: Date;
  endDate?: Date;
  spotCount?: number;
  cities?: string[];
  category?: string;
  price?: PriceRange;
};

export const MAX_PAGE_SIZE = 100;

function buildAvailabilityFilter({
  startDate,
  endDate,
  spotCount,
}: {
  startDate?: Date;
  endDate?: Date;
  spotCount?: number;
}): Prisma.ExperienceWhereInput | undefined {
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
  price?: PriceRange,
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
  } = args;
  const skip = (page - 1) * pageSize;
  const filters = [
    { published: true },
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