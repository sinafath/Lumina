import prisma from "../prisma/prisma";
import { cacheTag } from "next/cache";
import type { Language, Prisma } from "@/database/generated/prisma/client";
import {
  REPOSITORY_CACHE_TAGS,
  revalidateRepositoryCache,
} from "../lib/cache-tags";

type ListCategoriesArgs = Omit<Prisma.CategoryFindManyArgs, "where"> & {
  language?: Language;
  where?: Prisma.CategoryWhereInput;
};

export async function listCategories({ language, where, ...args }: ListCategoriesArgs = {}) {
  "use cache";
  cacheTag(REPOSITORY_CACHE_TAGS.categories);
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
  const category = await prisma.category.create({ data });
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.categories,
    REPOSITORY_CACHE_TAGS.experiences,
  );
  return category;
}

export async function updateCategory(id: number, data: Prisma.CategoryUpdateArgs["data"]) {
  const category = await prisma.category.update({ where: { id }, data });
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.categories,
    REPOSITORY_CACHE_TAGS.experiences,
  );
  return category;
}

export async function deleteCategory(id: number) {
  const category = await prisma.category.delete({ where: { id } });
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.categories,
    REPOSITORY_CACHE_TAGS.experiences,
  );
  return category;
}
