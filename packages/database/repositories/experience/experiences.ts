import "server-only";
import { withObservability } from "../../lib/observability/with-observability";
import prisma from "../../prisma/prisma";
import { type Language, type Prisma } from "@/database/generated/prisma/client";

import { revalidateExperienceCache, tagExperiencesCache } from "@/database/lib/cache/experience";
export { listExperiencesFilter } from "./experience-filters";

type ListExperiencesArgs = Pick<
  Prisma.ExperienceFindManyArgs,
  "take" | "skip" | "where" | "orderBy"
> & {
  language?: Language;
  includeUnpublished?: boolean;
  requireAvailability?: boolean;
};

async function listExperiencesImpl ({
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

async function getExperienceByIdImpl (id: number, language: Language) {
  return prisma.experience.findUnique({
    where: { id, translations: { some: { language } } },
    include: { translations: { where: { language } } },
  });
}

async function getReviewByExperienceIdImpl (
  experienceId: number,
  language: Language,
) {
  return prisma.review.findFirst({
    where: { experienceId, language },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
  });
}

async function getLatestExperiencesImpl (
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

async function listExperienceSlugsImpl () {
  "use cache";
  tagExperiencesCache();
  const experiences = await prisma.experience.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return experiences;
}

async function createExperienceImpl (data: Prisma.ExperienceCreateArgs["data"]) {
  const experience = await prisma.experience.create({
    data,
  });
  const { id } = experience
  revalidateExperienceCache(id)
  return experience;
}

async function updateExperienceImpl (id: number, data: Prisma.ExperienceUpdateArgs["data"]) {
  const experience = await prisma.experience.update({
    where: { id },
    data,
  });
  revalidateExperienceCache(id)
  return experience;
}

async function deleteExperienceImpl (id: number) {
  const experience = await prisma.experience.delete({ where: { id } });
  revalidateExperienceCache(id)
  return experience;
}

export const listExperiences = withObservability(
  { module: "experiences", operation: "listExperiences", layer: "repository" },
  listExperiencesImpl,
);

export const getExperienceById = withObservability(
  { module: "experiences", operation: "getExperienceById", layer: "repository" },
  getExperienceByIdImpl,
);

export const getReviewByExperienceId = withObservability(
  { module: "experiences", operation: "getReviewByExperienceId", layer: "repository" },
  getReviewByExperienceIdImpl,
);

export const getLatestExperiences = withObservability(
  { module: "experiences", operation: "getLatestExperiences", layer: "repository" },
  getLatestExperiencesImpl,
);

export const listExperienceSlugs = withObservability(
  { module: "experiences", operation: "listExperienceSlugs", layer: "repository" },
  listExperienceSlugsImpl,
);

export const createExperience = withObservability(
  { module: "experiences", operation: "createExperience", layer: "repository" },
  createExperienceImpl,
);

export const updateExperience = withObservability(
  { module: "experiences", operation: "updateExperience", layer: "repository" },
  updateExperienceImpl,
);

export const deleteExperience = withObservability(
  { module: "experiences", operation: "deleteExperience", layer: "repository" },
  deleteExperienceImpl,
);

