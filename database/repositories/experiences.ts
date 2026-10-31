import prisma from "../prisma/prisma";
import type { Language, Prisma } from "@/database/generated/prisma/client";

function experienceInclude(language?: Language) {
  return {
    include: {
      translations: language ? { where: { language } } : true,
      images: true,
      price: true,
      owner: true,
    }
  };
}
export async function listExperiences({
  language,
  take,
  skip,
  where,
  orderBy,
}: Pick<Prisma.ExperienceFindManyArgs,
 "take" | "skip" | "where" | "orderBy"> & {
  language?: Language;
}) {
  return prisma.experience.findMany({
    take,
    skip,
    where: {
      AND: [
        where ?? {},
        { translations: { some: { language } } },
      ],
    },
    orderBy,
    ...experienceInclude(language)
  });
}

export async function getExperienceById(id: number, language: Language) {
  return prisma.experience.findUnique({
    where: { id, translations: { some: { language } } },
    ...experienceInclude(language),
  });
}

export async function createExperience(data:
   Prisma.ExperienceCreateArgs["data"], language?: Language) {
  return prisma.experience.create({
    data,
    ...experienceInclude(language),
  });
}

export async function updateExperience(id: number, 
  data: Prisma.ExperienceUpdateArgs["data"],
   language?: Language) {
  return prisma.experience.update({
    where: { id },
    data,
    ...experienceInclude(language),
  });
}

export async function deleteExperience(id: number) {
  return prisma.experience.delete({ where: { id } });
}
