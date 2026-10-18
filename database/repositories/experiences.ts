import prisma from "../lib/prisma";
import type { Language, Prisma } from "@/database/generated/prisma/client";

function getbyLanguage(language: Language) {
  return {
    where: { translations: { some: { language } } },
    include: { translations: { where: { language } } }
  }

}
export async function listExperiences({
  language,
  take,
  skip,
  where,
  orderBy,
}: Pick<Prisma.ExperienceFindManyArgs, "take" | "skip" | "where" | "orderBy"> & {
  language: Language;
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
    include: {
      translations: { where: { language } },
      images: true,
      price: true,
      location: { include: { translations: { where: { language } } } },
      owner: true,
    },
  });
}

export async function getExperienceById(id: number, language: Language) {
  return prisma.experience.findUnique({
    where: { id, translations: { some: { language } } },
    include: {
      translations: { where: { language } },
      images: true,
      price: true,
      location: { include: { translations: { where: { language } } } },
      owner: true,
   },
  });
}

export async function createExperience(data: Prisma.ExperienceCreateArgs["data"],language ?: Language ) {
  return prisma.experience.create({
    data,
    include: {
      translations: { where: { language } },
     },
  });
}

export async function updateExperience(id: number, data: Prisma.ExperienceUpdateArgs["data"],language ?: Language ) {
  return prisma.experience.update({
    where: { id },
    data,
      include: {
      translations: { where:  { language } },
     },
  });
}

export async function deleteExperience(id: number) {
  return prisma.experience.delete({ where: { id } });
}
