import prisma from "../prisma/prisma";
import type { Language, Prisma } from "@/database/generated/prisma/client";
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
    include: {
      translations: language ? { where: { language } } : true,
    },
  });
}

export async function getExperienceById(id: number, language: Language) {
  return prisma.experience.findUnique({
    where: { id, translations: { some: { language } } },
    include: { translations: { where: { language } } },
  });
}

export async function getExperienceTranslationByExperienceId(
  experienceId: number,
  language: Language,
) {
  return prisma.experienceTranslation.findUnique({
    where: {
      experienceId_language: { experienceId, language },
    },
  });
}

export async function getCityByExperienceId(
  experienceId: number,
  language: Language,
) {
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