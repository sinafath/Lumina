import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listCategories(args: Prisma.CategoryFindManyArgs = {}) {
  return prisma.category.findMany(args);
}

export async function getCategoryById(id: number) {
  return prisma.category.findUnique({ where: { id } });
}

export async function createCategory(data: Prisma.CategoryCreateArgs["data"]) {
  return prisma.category.create({ data });
}

export async function updateCategory(id: number, data: Prisma.CategoryUpdateArgs["data"]) {
  return prisma.category.update({ where: { id }, data });
}

export async function deleteCategory(id: number) {
  return prisma.category.delete({ where: { id } });
}
