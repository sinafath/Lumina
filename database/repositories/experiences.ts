import prisma from "../prisma/prisma";
import type { Language, Prisma } from "@/database/generated/prisma/client";
export { listExperiencesFilter } from "./experience-filters";

type ListExperiencesArgs = Pick<
  Prisma.ExperienceFindManyArgs,
  "take" | "skip" | "where" | "orderBy"
> & {
  language?: Language;
};

export async function listExperiences({
  language,
  take,
  skip,
  where,
  orderBy,
}: ListExperiencesArgs) {
  return prisma.experience.findMany({
    take,
    skip,
    where: language
      ? {
          AND: [where ?? {}, { translations: { some: { language } } }],
        }
      : where,
    orderBy,
  });
}

export async function getExperienceById(id: number, language: Language) {
  return prisma.experience.findUnique({
    where: { id, translations: { some: { language } } },
    include: { translations: { where: { language } } },
  });
}

async function getExperienceCardData(
  where: Prisma.ExperienceWhereUniqueInput,
  language: Language,
  currency: string = "USD",
) {
  const experience = await prisma.experience.findUnique({
    where,
    select: {
      slug: true,
      translations: {
        where: { language },
        select: { title: true },
        take: 1,
      },
      prices: {
        where: { currency },
        select: { amountCents: true, currency: true },
        take: 1,
      },
      location: {
        select: {
          translations: {
            where: { language },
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

  if (!experience) return null;

  return {
    slug: experience.slug,
    translation: experience.translations[0] ?? null,
    price: experience.prices[0] ?? null,
    city:
      experience.location?.translations[0]?.city?.translations[0] ?? null,
    review:
      experience._count.reviews > 0
        ? {
            averageRating:
              experience.reviews.reduce((sum, r) => sum + r.rating, 0) /
              experience._count.reviews,
            count: experience._count.reviews,
          }
        : null,
  };
}

export async function getExperienceCardDataById(
  experienceId: number,
  language: Language,
  currency: string = "USD",
) {
  return getExperienceCardData({ id: experienceId }, language, currency);
}

export async function getExperienceCardDataBySlug(
  slug: string,
  language: Language,
  currency: string = "USD",
) {
  return getExperienceCardData({ slug }, language, currency);
}

export async function getCityByExperienceId(
  experienceId: number,
  language: Language,
) {
  const experience = await prisma.experience.findUnique({
    where: { id: experienceId },
    select: {
      location: {
        select: {
          translations: {
            where: { language },
            select: {
              city: {
                select: {
                  translations: {
                    where: { language },
                  },
                },
              },
            },
          },
        },
      },
    },
  });

  return (
    experience?.location?.translations[0]?.city?.translations[0] ?? null
  );
}

export async function getReviewByExperienceId(
  experienceId: number,
  language: Language,
) {
  return prisma.review.findFirst({
    where: { experienceId, language },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
  });
}

export async function listExperienceSlugs() {
  const experiences = await prisma.experience.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return experiences.map((e) => e.slug);
}

export async function getExperiencePageDataBySlug(
  slug: string,
  language: Language,
) {
  return prisma.experience.findUnique({
    where: { slug },
    select: {
      id: true,
      slug: true,
      translations: {
        where: { language },
        select: { title: true, description: true },
        take: 1,
      },
      images: {
        select: { id: true, url: true, alt: true },
      },
      location: {
        select: {
          translations: {
            where: { language },
            select: { name: true, country: true, city: { select: { translations: { where: { language }, select: { name: true }, take: 1 } } } },
            take: 1,
          },
        },
      },
      reviews: {
        select: { id: true, rating: true, title: true, body: true, createdAt: true, user: { select: { profile: { select: { name: true } } } } },
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      },
      features: {
        select: {
          feature: {
            select: {
              id: true,
              icon: true,
              translations: { where: { language }, select: { description: true }, take: 1 },
            },
          },
        },
      },
      timeline: {
        select: {
          id: true,
          position: true,
          translations: { where: { language }, select: { time: true, description: true }, take: 1 },
        },
        orderBy: { position: "asc" },
      },
      prices: {
        select: { amountCents: true, currency: true },
        take: 1,
      },
    },
  });
}

export async function getSimilarExperiencesByCategory(
  slug: string,
  language: Language,
  take: number = 4,
) {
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

  const categoryIds = currentExperience.categories.map((c) => c.id);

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

  return experiences.map((exp) => {
    const translation = exp.translations[0];
    const image =
      exp.images[0]?.url ??
      "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png";
    const cityName =
      exp.location?.translations[0]?.city?.translations[0]?.name ??
      exp.location?.translations[0]?.name ??
      "";
    const reviewCount = exp._count.reviews;
    const averageRating =
      reviewCount > 0
        ? exp.reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount
        : null;

    return {
      id: exp.id,
      slug: exp.slug,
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

export async function createExperience(data: Prisma.ExperienceCreateArgs["data"]) {
  return prisma.experience.create({
    data,
  });
}

export async function updateExperience(id: number, data: Prisma.ExperienceUpdateArgs["data"]) {
  return prisma.experience.update({
    where: { id },
    data,
  });
}

export async function deleteExperience(id: number) {
  return prisma.experience.delete({ where: { id } });
}