import "server-only";

import { z } from "zod";
import { Currency, Language } from "@/database/generated/prisma/client";
import {
  getExperiencePageDataBySlug as getExperiencePageDataBySlugRepository,
  getLatestExperiences as getLatestExperiencesRepository,
  listExperienceSlugs as listExperienceSlugsRepository,
  getSimilarExperiencesByCategory as getSimilarExperiencesByCategoryRepository,
  listExperiencesFilter as listExperiencesFilterRepository,
} from "@/database/repositories";
import { enforceIpRateLimit, RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit";
import { listExperiencesFilterSchema } from "@/database/schema/experienceFilter";
import {
  getExperienceCardData,
  getExperienceCardDataNotCached
} from "@/database/repositories/experience/experience-by-slug";
import { Locale } from "@/ui/lib/i18n/locales";
import {
  buildAvailabilityFilter,
  buildCategoryFilter,
  buildCityFilter,
  buildLanguageFilter,
  buildPriceFilter
} from "@/database/repositories/experience/experience-filters";
import formatCurrency from "@/ui/lib/localization/formatCurrency";
import formatRelativeTime from "@/ui/lib/localization/formatRelativeTime";

async function getExperienceCardDataById(
  experienceId: number,
  currency: Currency = Currency.USD,
  locale: Language
) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.ExperienceCardById);
  const experience = await getExperienceCardDataNotCached(
    { id: experienceId }, locale, currency,
  );
  if (!experience) return null;
  const {
    location: {
      city: { translations: [city] },
    },
    translations: [{ title }],
    prices: [{ amountCents }],
    createdAt,
    review:{
      averageRating,
      count
    },
    ...rest
  } = experience;
  return {
    ...rest,
    title,
    city,
    createdAt: formatRelativeTime(createdAt, locale),
    price: formatCurrency(amountCents, currency, locale),
    amountCents,
    currency,
    review:{

      averageRating:averageRating ?? 0,
      count
    }
  };
}

type ListExperiencesFilterArgs = z.input<
  typeof listExperiencesFilterSchema
>;

async function listExperiencesFilter(
  args: ListExperiencesFilterArgs,
) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.listExperiencesFilter);
  const data = listExperiencesFilterSchema.parse(args)
  const {
    pagination: { page, pageSize },
    language,
    startDate,
    endDate,
    spotCount,
    cities,
    category,
    price,
  } = data;
  const filters = [
    { published: true },
    buildAvailabilityFilter({ startDate, endDate, spotCount }),
    buildCityFilter(cities),
    buildCategoryFilter(category),
    buildPriceFilter(price),
    buildLanguageFilter(language),
  ]
  const [experiences, totalItems] = await listExperiencesFilterRepository(
    filters,
    (page - 1) * pageSize
    , pageSize
  );

  const totalPages = Math.ceil(totalItems / pageSize);
  return {
    experiences,
    pagination: {
      page,
      pageSize,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
    language
  };
}

async function getExperiencePageDataBySlug(
  slug: string,
  language: Language,
) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.experiencePageBySlug);
  const experience = await getExperiencePageDataBySlugRepository(slug, language);
  if (!experience) return null
  const {
    reviews,
    location: { translations: [translation] },
    ...rest
  } = experience
  return {
    ...rest,
    reviews: reviews.map(
      ({ user: { profile: { firstName, lastName } }, ...rest }) => ({
        firstName,
        lastName,
        ...rest,
      }),
    ),
    location: translation,
  }
}

async function getLatestExperiences(language: Language) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.latestExperiences);
  const experiences = await getLatestExperiencesRepository(language, 4);
  return experiences.map(({ _count: { reviews: reviewCount },
    location: { translations: [{ name: cityName }] }, averageRating,
    translations: [{ title }], ...rest
  }) => {
    return {
      averageRating,
      reviewCount,
      title,
      details: cityName,
      rating: averageRating !== null
        ? `★ ${averageRating.toFixed(2)} (${reviewCount})`
        : undefined,
      ...rest
    }
  })
}

async function listExperienceSlugs() {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.experienceSlugs);
  return (await listExperienceSlugsRepository()).map(({ slug }) => slug);

}

async function getSimilarExperiencesByCategory(
  slug: string,
  language: Language,
) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.similarExperiencesByCategory);
  const experiences = await getSimilarExperiencesByCategoryRepository(
    slug,
    language,
    2,
  );
  return experiences.map(({ translations: [{ title }],
    coverImage, _count: { reviews: reviewCount },
    averageRating, location: {
      city: { translations: [{ name: cityName }] },
    }, ...rest }) => {
    return {
      title,
      cityName,
      coverImage,
      review: { averageRating, count: reviewCount },
      ...rest
    }
  })
}


async function getExperienceCardDataBySlug(
  locale: Locale,
  slug: string,
  currency: Currency = Currency.USD,
) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.experienceCardBySlug);
  const experience = await getExperienceCardData(
    { slug },
    locale, currency
  )

  if (!experience) return null;
  const {
    language,
    location: {
      city: { translations: [city] },
    },
    translations: [{ title }],
    prices: [{ amountCents }],
    ...rest
  } = experience;
  return {
    ...rest,
    title,
    language,
    city,
    price: formatCurrency(amountCents, currency, language),
    amountCents,
    currency,
  };
}

export {
  getExperienceCardDataBySlug,
  getSimilarExperiencesByCategory,
  listExperienceSlugs,
  getLatestExperiences,
  getExperiencePageDataBySlug,
  listExperiencesFilter,
  getExperienceCardDataById,
  type ListExperiencesFilterArgs
}
export default listExperiencesFilter;