import prisma from "../../prisma/prisma";
import { cacheTag, revalidateTag } from "next/cache";
import type { Language, Prisma } from "@/database/generated/prisma/client";
import { getExperienceCardData } from "./experience-by-slug";
import {
  cacheById,
  cacheExperiencesById,
  REPOSITORY_CACHE_TAGS,
  revalidateById,
  revalidateExperiencesById,
  revalidateRepositoryCache,
} from "../../lib/cache-tags";
export { listExperiencesFilter } from "./experience-filters";

type ListExperiencesArgs = Pick<
  Prisma.ExperienceFindManyArgs,
  "take" | "skip" | "where" | "orderBy"
> & {
  language?: Language;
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
        AND: [where ?? {}, { translations: { some: { language } } }],
      }
      : where,
    orderBy,
  });
}

export async function getExperienceById(id: number, language: Language) {
  return prisma.experience.findUnique({
    where: { id, translations: { some: { language } } },
    include: { translations: { where: { language } } },
  });
}

export async function getExperienceCardDataById(
  experienceId: number,
  language: Language,
  currency: string = "USD",
) {
  "use cache";
  cacheExperiencesById(experienceId)
  cacheTag(REPOSITORY_CACHE_TAGS.experiences, REPOSITORY_CACHE_TAGS.cities);
  return getExperienceCardData({ id: experienceId }, language, currency);
}

export async function getCityByExperienceId(
  experienceId: number,
  language: Language,
) {
  "use cache";
  cacheTag(REPOSITORY_CACHE_TAGS.experiences, REPOSITORY_CACHE_TAGS.cities);
  const experience = await prisma.experience.findUnique({
    where: { id: experienceId },
    select: {
      location: {
        select: {
          translations: {
            where: { language },
            select: {
              city: {
                select: {
                  translations: {
                    where: { language },
                  },
                },
              },
            },
          },
        },
      },
    },
  });

  return (
    experience?.location?.translations[0]?.city?.translations[0] ?? null
  );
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

export async function listExperienceSlugs() {
  "use cache";
  cacheTag(REPOSITORY_CACHE_TAGS.experiences);
  const experiences = await prisma.experience.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return experiences.map((e) => e.slug);
}

export async function createExperience(data: Prisma.ExperienceCreateArgs["data"]) {
  const experience = await prisma.experience.create({
    data,
  });
  const { slug} = experience
  revalidateExperiencesById(experience.id)
  revalidateTag(slug, "max")
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.experiences,
    REPOSITORY_CACHE_TAGS.cities,
  );
  return experience;
}

export async function updateExperience(id: number, data: Prisma.ExperienceUpdateArgs["data"]) {
  const experience = await prisma.experience.update({
    where: { id },
    data,
  });
  const { slug } = experience
  revalidateExperiencesById(experience.id)
  revalidateTag(slug, "max")
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.experiences,
    REPOSITORY_CACHE_TAGS.cities,
  );
  return experience;
}

export async function deleteExperience(id: number) {
  const experience = await prisma.experience.delete({ where: { id } });
  const { slug, id: idNumber } = experience
  revalidateExperiencesById(experience.id)
  revalidateTag(slug, "max")
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.experiences,
    REPOSITORY_CACHE_TAGS.cities,
  );
  return experience;
}