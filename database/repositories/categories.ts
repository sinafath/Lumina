import prisma from "../prisma/prisma";
import type { Language, Prisma } from "@/database/generated/prisma/client";

type ListCategoriesArgs = Omit<Prisma.CategoryFindManyArgs, "where"> & {
  language?: Language;
  where?: Prisma.CategoryWhereInput;
};

export async function listCategories({ language, where, ...args }: ListCategoriesArgs = {}) {
  return prisma.category.findMany({
    ...args,
    where: language
      ? { AND: [where ?? {}, { translations: { some: { language } } }] }
      : where,
    select: {
      id: true,
      slug: true,
      translations: language ? { where: { language } } : true,
    },
  });
}

export async function getCategoryById(id: number, language?: Language) {
  return prisma.category.findUnique({
    where: {
      id,
      ...(language ? { translations: { some: { language } } } : {}),
    },
    include: {
      translations: language ? { where: { language } } : true,
    },
  });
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
