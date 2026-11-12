import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listExperienceFeatureTranslations(args: Prisma.ExperienceFeatureTranslationFindManyArgs = {}) {
  return prisma.experienceFeatureTranslation.findMany(args);
}

export async function getExperienceFeatureTranslationById(id: number) {
  return prisma.experienceFeatureTranslation.findUnique({ where: { id } });
}

export async function createExperienceFeatureTranslation(data: Prisma.ExperienceFeatureTranslationCreateArgs["data"]) {
  return prisma.experienceFeatureTranslation.create({ data });
}

export async function updateExperienceFeatureTranslation(id: number, data: Prisma.ExperienceFeatureTranslationUpdateArgs["data"]) {
  return prisma.experienceFeatureTranslation.update({ where: { id }, data });
}

export async function deleteExperienceFeatureTranslation(id: number) {
  return prisma.experienceFeatureTranslation.delete({ where: { id } });
}
