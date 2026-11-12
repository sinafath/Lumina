import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listCategoryTranslations(args: Prisma.CategoryTranslationFindManyArgs = {}) {
  return prisma.categoryTranslation.findMany(args);
}

export async function getCategoryTranslationById(id: number) {
  return prisma.categoryTranslation.findUnique({ where: { id } });
}

export async function createCategoryTranslation(data: Prisma.CategoryTranslationCreateArgs["data"]) {
  return prisma.categoryTranslation.create({ data });
}

export async function updateCategoryTranslation(id: number, data: Prisma.CategoryTranslationUpdateArgs["data"]) {
  return prisma.categoryTranslation.update({ where: { id }, data });
}

export async function deleteCategoryTranslation(id: number) {
  return prisma.categoryTranslation.delete({ where: { id } });
}
