import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listExperienceTranslations(args: Prisma.ExperienceTranslationFindManyArgs = {}) {
  return prisma.experienceTranslation.findMany(args);
}

export async function getExperienceTranslationById(id: number) {
  return prisma.experienceTranslation.findUnique({ where: { id } });
}

export async function createExperienceTranslation(data: Prisma.ExperienceTranslationCreateArgs["data"]) {
  return prisma.experienceTranslation.create({ data });
}

export async function updateExperienceTranslation(id: number, data: Prisma.ExperienceTranslationUpdateArgs["data"]) {
  return prisma.experienceTranslation.update({ where: { id }, data });
}

export async function deleteExperienceTranslation(id: number) {
  return prisma.experienceTranslation.delete({ where: { id } });
}
