import "server-only";
import prisma from "../../prisma/prisma";
import { Currency, type Language, type Prisma } from "@/database/generated/prisma/client";
import tagExperienceCache from "@/database/lib/cache/experiene";


export async function getExperienceCardData(
  where: Prisma.ExperienceWhereUniqueInput,
  language: Language,
  currency: Currency = Currency.USD,
) {
  "use cache";
  const experience = await prisma.experience.findUnique({
    where,
    select: {
      id: true,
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
  tagExperienceCache(experience.id);
  return experience
}


export async function getExperiencePageDataBySlug(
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
  if (!experience) return null
  const { id } = experience
  id && tagExperienceCache(id)
  return experience;
}
