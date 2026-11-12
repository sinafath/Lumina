import prisma from "../prisma/prisma";
import type { Language, Prisma } from "@/database/generated/prisma/client";

type ListExperienceFeaturesArgs = Omit<Prisma.ExperienceFeatureFindManyArgs, "where"> & {
  language?: Language;
  where?: Prisma.ExperienceFeatureWhereInput;
};

export async function listExperienceFeatures({ language, where, ...args }: ListExperienceFeaturesArgs = {}) {
  return prisma.experienceFeature.findMany({
    ...args,
    where: language
      ? { AND: [where ?? {}, { translations: { some: { language } } }] }
      : where,
  });
}

export async function getExperienceFeatureById(id: number, language?: Language) {
  return prisma.experienceFeature.findUnique({
    where: {
      id,
      ...(language ? { translations: { some: { language } } } : {}),
    },
  });
}

export async function createExperienceFeature(data: Prisma.ExperienceFeatureCreateArgs["data"]) {
  return prisma.experienceFeature.create({ data });
}

export async function updateExperienceFeature(id: number, data: Prisma.ExperienceFeatureUpdateArgs["data"]) {
  return prisma.experienceFeature.update({ where: { id }, data });
}

export async function deleteExperienceFeature(id: number) {
  return prisma.experienceFeature.delete({ where: { id } });
}
