import "server-only";
import prisma from "../../prisma/prisma";
import type { Language, Prisma } from "@/database/generated/prisma/client";
import tagExperienceCache from "@/database/lib/cache/experiene";

export async function getSimilarExperiencesByCategory(
  slug: string,
  language: Language,
  take: number = 2,
) {
  "use cache";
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
  [...experiences, currentExperience].map(({ id }) => tagExperienceCache(id))
  return experiences;
}
