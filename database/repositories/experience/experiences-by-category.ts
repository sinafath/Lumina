import "server-only";
import prisma from "../../prisma/prisma";
import { cacheTag } from "next/cache";
import type { Language, Prisma } from "@/database/generated/prisma/client";
import { REPOSITORY_CACHE_TAGS } from "../../lib/cache/cache-tags";

export async function getSimilarExperiencesByCategory(
  slug: string,
  language: Language,
  take: number = 2,
) {
  "use cache";
  cacheTag(
    REPOSITORY_CACHE_TAGS.experiences,
    REPOSITORY_CACHE_TAGS.categories,
    REPOSITORY_CACHE_TAGS.cities,
  );
  const currentExperience = await prisma.experience.findUnique({
    where: { slug },
    select: {
      id: true,
      categories: {
        select: { id: true },
      },
    },
  });

  if (!currentExperience) return [];

  const categoryIds = currentExperience.categories.map((category) => category.id);

  const where: Prisma.ExperienceWhereInput = {
    id: { not: currentExperience.id },
    published: true,
    ...(categoryIds.length > 0
      ? { categories: { some: { id: { in: categoryIds } } } }
      : {}),
  };

  const experiences = await prisma.experience.findMany({
    where,
    take,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    select: {
      id: true,
      slug: true,
      translations: {
        where: { language },
        select: { title: true },
        take: 1,
      },
      images: {
        select: { url: true, alt: true },
        take: 1,
      },
      location: {
        select: {
          translations: {
            where: { language },
            select: {
              name: true,
              city: {
                select: {
                  translations: {
                    where: { language },
                    select: { name: true },
                    take: 1,
                  },
                },
              },
            },
            take: 1,
          },
        },
      },
      _count: {
        select: { reviews: true },
      },
      reviews: {
        select: { rating: true },
      },
    },
  });

  return experiences;
}
