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
      features: {
        where: { feature: { is: { translations: { some: { language } } } } },
        include: { feature: { include: { translations: { where: { language } } } } },
        orderBy: { position: "asc" },
      },
      timeline: {
        ...getbyLanguage(language),

        orderBy: { position: "asc" },
      },
      categories: {
        ...getbyLanguage(language),

      },
      tags: {
        ...getbyLanguage(language),

      },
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
      features: {
        where: { feature: { is: { translations: { some: { language } } } } },
        include: { feature: { include: { translations: { where: { language } } } } },
        orderBy: { position: "asc" },
      },
      timeline: {
        ...getbyLanguage(language),

        orderBy: { position: "asc" },
      },
      categories: {
        ...getbyLanguage(language),

      },
      tags: {
        ...getbyLanguage(language),

      },
      images: true,
      price: true,
      location: { include: { translations: { where: { language } } } },
      owner: true,
      reviews: { where: { language } },
    },
  });
}

export async function createExperience(data: Prisma.ExperienceCreateArgs["data"]) {
  return prisma.experience.create({
    data,
    include: {
      translations: true,
      features: {
        include: { feature: { include: { translations: true } } },
        orderBy: { position: "asc" },
      },
      timeline: { include: { translations: true }, orderBy: { position: "asc" } },
    },
  });
}

export async function updateExperience(id: number, data: Prisma.ExperienceUpdateArgs["data"]) {
  return prisma.experience.update({
    where: { id },
    data,
    include: {
      translations: true,
      features: {
        include: { feature: { include: { translations: true } } },
        orderBy: { position: "asc" },
      },
      timeline: { include: { translations: true }, orderBy: { position: "asc" } },
    },
  });
}

export async function deleteExperience(id: number) {
  return prisma.experience.delete({ where: { id } });
}
