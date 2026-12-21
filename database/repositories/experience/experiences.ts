import "server-only";
import prisma from "../../prisma/prisma";
import { cacheTag, revalidateTag } from "next/cache";
import { Currency, type Language, type Prisma } from "@/database/generated/prisma/client";
import { getExperienceCardData } from "./experience-by-slug";
import {
  REPOSITORY_CACHE_TAGS,
  revalidateRepositoryCache,
} from "../../lib/cache/cache-tags";
import tagExperienceCache, { revalidateExperienceCache, tagExperiencesCache } from "@/database/lib/cache/experiene";
export { listExperiencesFilter } from "./experience-filters";

type ListExperiencesArgs = Pick<
  Prisma.ExperienceFindManyArgs,
  "take" | "skip" | "where" | "orderBy"
> & {
  language?: Language;
  includeUnpublished?: boolean;
  requireAvailability?: boolean;
};

export async function listExperiences({
  language,
  take,
  skip,
  where,
  orderBy,
  includeUnpublished = false,
  requireAvailability = false,
}: ListExperiencesArgs) {
  const filters: Prisma.ExperienceWhereInput[] = [where ?? {}];
  if (!includeUnpublished) {
    filters.push({ published: true });
  }
  if (requireAvailability) {
    filters.push({ availability: { some: { spotCount: { gt: 0 } } } });
  }
  if (language) {
    filters.push({ translations: { some: { language } } });
  }
  return prisma.experience.findMany({
    take,
    skip,
    where: { AND: filters },
    orderBy,
  });
}

export async function getExperienceById(id: number, language: Language) {
  return prisma.experience.findUnique({
    where: { id, translations: { some: { language } } },
    include: { translations: { where: { language } } },
  });
}

export async function getReviewByExperienceId(
  experienceId: number,
  language: Language,
) {
  return prisma.review.findFirst({
    where: { experienceId, language },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
  });
}

export async function getLatestExperiences(
  language: Language,
  take: number = 4,
) {
  "use cache";
  tagExperiencesCache();

  const experiences = await prisma.experience.findMany({
    where: {
      published: true,
      translations: { some: { language } },
    },
    take,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    select: {
      id: true,
      slug: true,
      translations: {
        where: { language },
        select: { title: true },
        take: 1,
      },
      coverImage: true,
      location: {
        select: {
          translations: {
            where: { language },
            select: {
              name: true,
              city: {
                select: {
                  translations: {
                    where: { language },
                    select: { name: true },
                    take: 1,
                  },
                },
              },
            },
            take: 1,
          },
        },
      },
      _count: {
        select: { reviews: true },
      },
    },
  });

  const reviewAggregates = await prisma.review.groupBy({
    by: ["experienceId"],
    where: {
      experienceId: { in: experiences.map((e) => e.id) },
    },
    _avg: {
      rating: true,
    },
  });

  const averageRatings = new Map(
    reviewAggregates.map(({ experienceId, _avg: { rating } }) => [
      experienceId,
      rating,
    ]),
  );

  return experiences.map((experience) => ({
    ...experience,
    averageRating: averageRatings.get(experience.id) ?? null,
  }));
}

export async function listExperienceSlugs() {
  "use cache";
  tagExperiencesCache();
  const experiences = await prisma.experience.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return experiences;
}

export async function createExperience(data: Prisma.ExperienceCreateArgs["data"]) {
  const experience = await prisma.experience.create({
    data,
  });
  const { id } = experience
  revalidateExperienceCache(id)
  return experience;
}

export async function updateExperience(id: number, data: Prisma.ExperienceUpdateArgs["data"]) {
  const experience = await prisma.experience.update({
    where: { id },
    data,
  });
  revalidateExperienceCache(id)
  return experience;
}

export async function deleteExperience(id: number) {
  const experience = await prisma.experience.delete({ where: { id } });
  revalidateExperienceCache(id)
  return experience;
}