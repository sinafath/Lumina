import "server-only";
import { withObservability } from "../../lib/observability/with-observability";

import prisma from "../../prisma/prisma";
import { Language, Prisma } from "@/database/generated/prisma/client";
import { priceRangeType } from "@/database/lib/schema/experienceFilter";
import { ExperienceWhereInput } from "@/database/generated/prisma/models";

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
  price?: priceRangeType[number],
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

async function listExperiencesFilterImpl (
  filtersArgs: (ExperienceWhereInput | undefined)[],
  skip:number,
  take:number
) {

  const filters = filtersArgs.filter(
    (filter): filter is Prisma.ExperienceWhereInput =>
      filter !== undefined,
  );

  const where: Prisma.ExperienceWhereInput | undefined =
    filters.length ? { AND: filters } : undefined;

  return await prisma.$transaction([
    prisma.experience.findMany({
      where,
      skip,
      take,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],

    }),
    prisma.experience.count({ where }),
  ]);


}

export {buildPriceFilter,buildLanguageFilter,buildCityFilter,buildAvailabilityFilter,buildCategoryFilter}

export const listExperiencesFilter = withObservability(
  { module: "experience-filters", operation: "listExperiencesFilter", layer: "repository" },
  listExperiencesFilterImpl,
);

