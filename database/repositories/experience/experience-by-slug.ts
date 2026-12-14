import "server-only";
import prisma from "../../prisma/prisma";
import { cacheTag } from "next/cache";
import { Currency, type Language, type Prisma } from "@/database/generated/prisma/client";
import { REPOSITORY_CACHE_TAGS } from "../../lib/cache-tags";

export async function getExperienceCardData(
  where: Prisma.ExperienceWhereUniqueInput,
  language: Language,
  currency: Currency = Currency.USD,
) {
  "use cache";
  cacheTag(REPOSITORY_CACHE_TAGS.experiences, REPOSITORY_CACHE_TAGS.cities);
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
      images: {
        select: { url: true, alt: true },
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
    image: experience.images[0] ?? null,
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

export async function getExperienceCardDataBySlug(
  slug: string,
  language: Language,
  currency: Currency = Currency.USD,
) {
  "use cache";
  cacheTag(REPOSITORY_CACHE_TAGS.experiences, REPOSITORY_CACHE_TAGS.cities, slug);
  const experience = await getExperienceCardData({ slug }, language, currency);
  if (!experience) return null;

  return {
    ...experience,
    translation: experience.translation ?? {
      title: undefined,
    },
    price: experience.price ?? {
      amountCents: undefined,
      currency: undefined,
    },
    city: experience.city ?? {
      name: undefined,
    },
  };
}

export async function getExperiencePageDataBySlug(
  slug: string,
  language: Language,
) {
  "use cache";
  cacheTag(REPOSITORY_CACHE_TAGS.experiences, REPOSITORY_CACHE_TAGS.cities, slug);
  const experience = await prisma.experience.findUnique({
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
        where: { language },
        select: { id: true, rating: true, title: true, body: true, createdAt: true, user: { select: { profile: { select: { firstName: true, lastName: true } } } } },
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        take: 2,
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

  if (!experience) return null;

  return {
    ...experience,
    images: experience.images.map((image) => ({
      ...image,
      alt: image.alt ?? "",
    })),
    reviews: experience.reviews.map((review) => {
      const { user: { profile } } = review;
      const { firstName, lastName } = profile ?? { firstName: "", lastName: "" };
      return {
        id: review.id,
        rating: review.rating,
        title: review.title,
        body: review.body,
        createdAt: review.createdAt,
        firstName: firstName ?? "",
        lastName: lastName ?? "",
      };
    }),
    location: {
      translations: [
        experience.location?.translations[0] ?? {
          name: null,
          country: null,
          city: null,
        },
      ],
    },
  };
}
