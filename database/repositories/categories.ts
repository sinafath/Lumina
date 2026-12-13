import "server-only";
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

export async function getFeaturedCategories(language: Language, take: number = 4) {
  "use cache";
  cacheTag(REPOSITORY_CACHE_TAGS.categories);
  const categories = await prisma.category.findMany({
    where: {
      translations: { some: { language } },
      experiences: { some: { published: true } },
    },
    take,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      slug: true,
      translations: {
        where: { language },
        select: { name: true },
        take: 1,
      },
      images: {
        select: { url: true },
        take: 1,
      },
    },
  });

  return categories.map((category) => ({
    id: category.id,
    slug: category.slug,
    title: category.translations[0]?.name ?? "",
    image:
      category.images[0]?.url ??
      "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png",
  }));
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
