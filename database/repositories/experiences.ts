
import prisma from "../prisma/prisma";
import type { Language, Prisma } from "@/database/generated/prisma/client";

type ListExperiencesArgs = Pick<
  Prisma.ExperienceFindManyArgs,
  "take" | "skip" | "where" | "orderBy"
> & {
  language?: Language;
};

type ListExperiencesFilterArgs = ListExperiencesArgs & {
  startDate?: Date;
  endDate?: Date;
  spotCount?: number;
  city?: string;
};

export async function listExperiences({
  language,
  take,
  skip,
  where,
  orderBy,
}: ListExperiencesArgs) {
  return prisma.experience.findMany({
    take,
    skip,
    where: language
      ? {
        AND: [
          where ?? {},
          { translations: { some: { language } } },
        ],
      }
      : where,
    orderBy,
    include: {
      translations: language ? { where: { language } } : true,
    },
  });
}
function buildAvailabilityFilter({
  startDate,
  endDate,
  spotCount,
}: Pick<ListExperiencesFilterArgs, "startDate" | "endDate" | "spotCount">): Prisma.ExperienceWhereInput | undefined {
  if (!startDate && !endDate && spotCount === undefined) return undefined;

  return {
    availability: {
      some: {
        AND: [
          ...[startDate, endDate]
            .filter((date): date is Date => date !== undefined)
            .map((date) => ({
              startDate: { lte: date },
              endDate: { gte: date },
            })),
          ...(spotCount !== undefined
            ? [{ spotCount: { gte: spotCount } }]
            : []),
        ],
      },
    },
  };
}

function buildCityFilter(city?: string): Prisma.ExperienceWhereInput | undefined {
  return city
    ? {
        location: {
          is: {
            translations: {
              some: {
                city: {
                  is: {
                    translations: {
                      some: {
                        name: {
                          contains: city,
                          mode: "insensitive",
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      }
    : undefined;
}

export async function listExperiencesFilter({
  language,
  take,
  skip,
  where,
  orderBy,
  startDate,
  endDate,
  spotCount,
  city,
}: ListExperiencesFilterArgs) {
  if (startDate && endDate && startDate > endDate) {
    throw new RangeError("startDate must be before or equal to endDate.");
  }

  const filters = [
    where,
    buildAvailabilityFilter({ startDate, endDate, spotCount }),
    buildCityFilter(city),
  ].filter(
    (filter): filter is Prisma.ExperienceWhereInput =>
      filter !== undefined
  );

  return listExperiences({
    language,
    take,
    skip,
    where: filters.length ? { AND: filters } : undefined,
    orderBy,
  });
}

export async function getExperienceById(id: number, language: Language) {
  return prisma.experience.findUnique({
    where: { id, translations: { some: { language } } },
    include: { translations: { where: { language } } },
  });
}

export async function createExperience(data: Prisma.ExperienceCreateArgs["data"]) {
  return prisma.experience.create({
    data,
  });
}

export async function updateExperience(id: number, data: Prisma.ExperienceUpdateArgs["data"]) {
  return prisma.experience.update({
    where: { id },
    data,
  });
}

export async function deleteExperience(id: number) {
  return prisma.experience.delete({ where: { id } });
}