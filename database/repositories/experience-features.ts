import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listExperienceFeatures(args: Prisma.ExperienceFeatureFindManyArgs = {}) {
  return prisma.experienceFeature.findMany(args);
}

export async function getExperienceFeatureById(id: number) {
  return prisma.experienceFeature.findUnique({ where: { id } });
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
