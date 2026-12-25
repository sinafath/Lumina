import "server-only";
import { withObservability } from "../lib/observability/with-observability";
import prisma from "../prisma/prisma";
import { cacheTag } from "next/cache";
import type { Language, Prisma } from "@/database/generated/prisma/client";
import {
  REPOSITORY_CACHE_TAGS,
  revalidateRepositoryCache,
} from "../lib/cache/cache-tags";

type ListCategoriesArgs = Omit<Prisma.CategoryFindManyArgs, "where"> & {
  language?: Language;
  where?: Prisma.CategoryWhereInput;
};

async function listCategoriesImpl ({ language, where, ...args }: ListCategoriesArgs = {}) {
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

async function getFeaturedCategoriesImpl (language: Language, take: number = 4) {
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
        select: { url: true,alt:true },
        take: 1,
      },
    },
  });

  return categories;
}

async function getCategoryByIdImpl (id: number, language?: Language) {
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

async function createCategoryImpl (data: Prisma.CategoryCreateArgs["data"]) {
  const category = await prisma.category.create({ data });
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.categories,
    REPOSITORY_CACHE_TAGS.experiences,
  );
  return category;
}

async function updateCategoryImpl (id: number, data: Prisma.CategoryUpdateArgs["data"]) {
  const category = await prisma.category.update({ where: { id }, data });
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.categories,
    REPOSITORY_CACHE_TAGS.experiences,
  );
  return category;
}

async function deleteCategoryImpl (id: number) {
  const category = await prisma.category.delete({ where: { id } });
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.categories,
    REPOSITORY_CACHE_TAGS.experiences,
  );
  return category;
}

export const listCategories = withObservability(
  { module: "categories", operation: "listCategories", layer: "repository" },
  listCategoriesImpl,
);

export const getFeaturedCategories = withObservability(
  { module: "categories", operation: "getFeaturedCategories", layer: "repository" },
  getFeaturedCategoriesImpl,
);

export const getCategoryById = withObservability(
  { module: "categories", operation: "getCategoryById", layer: "repository" },
  getCategoryByIdImpl,
);

export const createCategory = withObservability(
  { module: "categories", operation: "createCategory", layer: "repository" },
  createCategoryImpl,
);

export const updateCategory = withObservability(
  { module: "categories", operation: "updateCategory", layer: "repository" },
  updateCategoryImpl,
);

export const deleteCategory = withObservability(
  { module: "categories", operation: "deleteCategory", layer: "repository" },
  deleteCategoryImpl,
);

