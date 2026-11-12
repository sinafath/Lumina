import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listExperienceTimelineTranslations(args: Prisma.ExperienceTimelineTranslationFindManyArgs = {}) {
  return prisma.experienceTimelineTranslation.findMany(args);
}

export async function getExperienceTimelineTranslationById(id: number) {
  return prisma.experienceTimelineTranslation.findUnique({ where: { id } });
}

export async function createExperienceTimelineTranslation(data: Prisma.ExperienceTimelineTranslationCreateArgs["data"]) {
  return prisma.experienceTimelineTranslation.create({ data });
}

export async function updateExperienceTimelineTranslation(id: number, data: Prisma.ExperienceTimelineTranslationUpdateArgs["data"]) {
  return prisma.experienceTimelineTranslation.update({ where: { id }, data });
}

export async function deleteExperienceTimelineTranslation(id: number) {
  return prisma.experienceTimelineTranslation.delete({ where: { id } });
}
