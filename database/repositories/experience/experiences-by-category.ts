import "server-only";
import prisma from "../../prisma/prisma";
import { cacheTag } from "next/cache";
import type { Language, Prisma } from "@/database/generated/prisma/client";
import { REPOSITORY_CACHE_TAGS } from "../../lib/cache-tags";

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

  return experiences.map((experience) => {
    const translation = experience.translations[0];
    const image =
      experience.images[0]?.url ??
      "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png";
    const cityName =
      experience.location?.translations[0]?.city?.translations[0]?.name ??
      experience.location?.translations[0]?.name ??
      "";
    const reviewCount = experience._count.reviews;
    const averageRating =
      reviewCount > 0
        ? experience.reviews.reduce((sum, review) => sum + review.rating, 0) /
          reviewCount
        : null;

    return {
      id: experience.id,
      slug: experience.slug,
      title: translation?.title ?? "",
      details: cityName,
      image,
      review:
        reviewCount > 0
          ? {
              averageRating: averageRating!,
              count: reviewCount,
            }
          : null,
    };
  });
}
