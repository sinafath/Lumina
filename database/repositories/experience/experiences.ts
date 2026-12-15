import "server-only";
import prisma from "../../prisma/prisma";
import { cacheTag, revalidateTag } from "next/cache";
import { Currency, type Language, type Prisma } from "@/database/generated/prisma/client";
import { getExperienceCardData } from "./experience-by-slug";
import {
  cacheById,
  cacheExperiencesById,
  REPOSITORY_CACHE_TAGS,
  revalidateById,
  revalidateExperiencesById,
  revalidateRepositoryCache,
} from "../../lib/cache-tags";
export { listExperiencesFilter } from "./experience-filters";

type ListExperiencesArgs = Pick<
  Prisma.ExperienceFindManyArgs,
  "take" | "skip" | "where" | "orderBy"
> & {
  language?: Language;
  // Domain rules for public browsing. Defaults keep unpublished/empty experiences hidden.
  includeUnpublished?: boolean;
  requireAvailability?: boolean;
};

export async function listExperiences({
  language,
  take,
  skip,
  where,
  orderBy,
  includeUnpublished = false,
  requireAvailability = false,
}: ListExperiencesArgs) {
  const filters: Prisma.ExperienceWhereInput[] = [where ?? {}];
  if (!includeUnpublished) {
    filters.push({ published: true });
  }
  if (requireAvailability) {
    filters.push({ availability: { some: { spotCount: { gt: 0 } } } });
  }
  if (language) {
    filters.push({ translations: { some: { language } } });
  }
  return prisma.experience.findMany({
    take,
    skip,
    where: { AND: filters },
    orderBy,
  });
}

export async function getExperienceById(id: number, language: Language) {
  return prisma.experience.findUnique({
    where: { id, translations: { some: { language } } },
    include: { translations: { where: { language } } },
  });
}

export async function getExperienceCardDataById(
  experienceId: number,
  language: Language,
  currency: Currency = Currency.USD,
) {
  "use cache";
  cacheExperiencesById(experienceId)
  const experience = await getExperienceCardData(
    { id: experienceId }, language, currency,
  );
  if (!experience) {
    throw new Error(`Experience ${experienceId} not found`);
  }

  return {
    ...experience,
    price: experience.price ?? {
      amountCents: undefined,
      currency: undefined,
    },
    review: experience.review ?? {
      count: 0,
      averageRating: 0,
    },
    image: experience.image ?? {
      url: "",
      alt: "",
    },
  };
}

export async function getCityByExperienceId(
  experienceId: number,
  language: Language,
) {
  "use cache";
  cacheTag(REPOSITORY_CACHE_TAGS.experiences, REPOSITORY_CACHE_TAGS.cities);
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

export async function getLatestExperiences(language: Language, take: number = 4) {
  "use cache";
  cacheTag(REPOSITORY_CACHE_TAGS.experiences, REPOSITORY_CACHE_TAGS.cities);
  const experiences = await prisma.experience.findMany({
    where: { published: true, translations: { some: { language } } },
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
        select: { url: true },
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
    const reviewCount = experience._count.reviews;
    const averageRating =
      reviewCount > 0
        ? experience.reviews.reduce((sum, review) => sum + review.rating, 0) /
        reviewCount
        : null;
    const cityName =
      experience.location?.translations[0]?.city?.translations[0]?.name ??
      experience.location?.translations[0]?.name ??
      "";

    return {
      id: experience.id,
      slug: experience.slug,
      title: experience.translations[0]?.title ?? "",
      details: cityName,
      image:
        experience.images[0]?.url,
      rating:
        averageRating !== null
          ? `★ ${averageRating.toFixed(2)} (${reviewCount})`
          : undefined,
    };
  });
}

export async function listExperienceSlugs() {
  "use cache";
  cacheTag(REPOSITORY_CACHE_TAGS.experiences);
  const experiences = await prisma.experience.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return experiences.map((e) => e.slug);
}

export async function createExperience(data: Prisma.ExperienceCreateArgs["data"]) {
  const experience = await prisma.experience.create({
    data,
  });
  const { slug} = experience
  revalidateExperiencesById(experience.id)
  revalidateTag(slug, "max")
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.experiences,
    REPOSITORY_CACHE_TAGS.cities,
  );
  return experience;
}

export async function updateExperience(id: number, data: Prisma.ExperienceUpdateArgs["data"]) {
  const experience = await prisma.experience.update({
    where: { id },
    data,
  });
  const { slug } = experience
  revalidateExperiencesById(experience.id)
  revalidateTag(slug, "max")
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.experiences,
    REPOSITORY_CACHE_TAGS.cities,
  );
  return experience;
}

export async function deleteExperience(id: number) {
  const experience = await prisma.experience.delete({ where: { id } });
  const { slug, id: idNumber } = experience
  revalidateExperiencesById(experience.id)
  revalidateTag(slug, "max")
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.experiences,
    REPOSITORY_CACHE_TAGS.cities,
  );
  return experience;
}