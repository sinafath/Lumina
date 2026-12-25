import "server-only";
import { withObservability } from "../../lib/observability/with-observability";
import prisma from "../../prisma/prisma";
import { Currency, type Language, type Prisma } from "@/database/generated/prisma/client";
import tagExperienceCache from "@/database/lib/cache/experience";

async function getExperienceCardDataNotCachedImpl (
  where: Prisma.ExperienceWhereUniqueInput,
  language: Language,
  currency: Currency = Currency.USD,
) {
  const experience = await prisma.experience.findUnique({
    where: {
      ...where,
      translations: { some: { language } },
      prices: { some: { currency } },
      location: {
        city: {
          translations: { some: { language } },
        },
      },
    },
    select: {
      createdAt: true,
      coverImage: true,
      id: true,
      slug: true,
      translations: {
        where: { language },
        select: { title: true },
        take: 1,
      },
      prices: {
        where: { currency },
        select: { amountCents: true },
        take: 1,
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

  if (!experience) return null;

  const {
    _count: { reviews: reviewCount },
    ...rest
  } = experience;

  const { _avg: { rating } } = await prisma.review.aggregate({
    where: { experienceId: experience.id },
    _avg: { rating: true },
  });

  return {
    ...rest,
    language,
    review: {
      averageRating: rating,
      count: reviewCount,
    },
  };
}

type GetExperienceCardDataArgs = Parameters<
  typeof getExperienceCardDataNotCached
>
async function getExperienceCardDataImpl (...args: GetExperienceCardDataArgs) {
  "use cache";
  const experience = await getExperienceCardDataNotCached(...args)
  if (!experience) return null;
  tagExperienceCache(experience.id);
  return experience
}

async function getExperiencePageDataBySlugImpl (
  slug: string,
  language: Language,
) {
    "use cache";

  const experience = await prisma.experience.findUnique({
    where: { slug },
    select: {
      id: true,
      slug: true,

      translations: {
        where: { language },
        select: {
          title: true,
          description: true,
        },
        take: 1,
      },

      images: {
        select: {
          id: true,
          url: true,
          alt: true,
        },
      },

      location: {
        select: {
          translations: {
            where: { language },
            select: {
              name: true,
              country: true,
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

      reviews: {
        where: {
          language,
          user: {
            is: {
              profile: {
                is: {
                  firstName: { not: null },
                  lastName: { not: null },
                },
              },
            },
          },
        },
        select: {
          id: true,
          rating: true,
          title: true,
          body: true,
          createdAt: true,
          user: {
            select: {
              profile: {
                select: {
                  firstName: true,
                  lastName: true,
                },
              },
            },
          },
        },
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        take: 2,
      },

      features: {
        select: {
          feature: {
            select: {
              id: true,
              icon: true,
              translations: {
                where: { language },
                select: { description: true },
                take: 1,
              },
            },
          },
        },
      },

      timeline: {
        select: {
          id: true,
          position: true,
          translations: {
            where: { language },
            select: {
              time: true,
              description: true,
            },
            take: 1,
          },
        },
        orderBy: { position: "asc" },
      },

      prices: {
        select: {
          amountCents: true,
          currency: true,
        },
        take: 1,
      },
    },
  });

  if (!experience) return null;
  tagExperienceCache(experience.id);

  return experience;
}

export const getExperienceCardDataNotCached = withObservability(
  { module: "experience-by-slug", operation: "getExperienceCardDataNotCached", layer: "repository" },
  getExperienceCardDataNotCachedImpl,
);

export const getExperienceCardData = withObservability(
  { module: "experience-by-slug", operation: "getExperienceCardData", layer: "repository" },
  getExperienceCardDataImpl,
);

export const getExperiencePageDataBySlug = withObservability(
  { module: "experience-by-slug", operation: "getExperiencePageDataBySlug", layer: "repository" },
  getExperiencePageDataBySlugImpl,
);

