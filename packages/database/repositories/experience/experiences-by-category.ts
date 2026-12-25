import "server-only";
import { withObservability } from "../../lib/observability/with-observability";
import prisma from "../../prisma/prisma";
import type { Language, Prisma } from "@/database/generated/prisma/client";
import tagExperienceCache from "@/database/lib/cache/experience";

async function getSimilarExperiencesByCategoryImpl (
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

  const categoryIds = currentExperience.categories.map(
    (category) => category.id,
  );

  const where: Prisma.ExperienceWhereInput = {
    id: { not: currentExperience.id },
    published: true,
    translations: {
      some: { language },
    },
    location: {
      is: {
        city: {
          is: {
            translations: {
              some: { language },
            },
          },
        },
      },
    },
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
      coverImage: {
        select: {
          url: true,
          alt: true
        }
      },
      location: {
        select: {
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
      },
      _count: {
        select: { reviews: true },
      },
    },
  });

  const reviewAggregates = await prisma.review.groupBy({
    by: ["experienceId"],
    where: {
      experienceId: {
        in: experiences.map((experience) => experience.id),
      },
    },
    _avg: {
      rating: true,
    },
  });

  const averageRatings = new Map(
    reviewAggregates.map((item) => [
      item.experienceId,
      item._avg.rating,
    ]),
  );

  [...experiences, currentExperience].forEach(({ id }) =>
    tagExperienceCache(id),
  );

  return experiences.map((experience) => ({
    ...experience,
    averageRating: averageRatings.get(experience.id) ?? null,
  }));
}

export const getSimilarExperiencesByCategory = withObservability(
  { module: "experiences-by-category", operation: "getSimilarExperiencesByCategory", layer: "repository" },
  getSimilarExperiencesByCategoryImpl,
);

