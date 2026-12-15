import "server-only";

import { z } from "zod";
import { Currency, Language } from "@/database/generated/prisma/client";
import { getLocalTimeZone } from "@internationalized/date";
import { searchSchema } from "@/database/schema/searchSchema";
import {
  getExperienceCardDataBySlug as getExperienceCardDataBySlugRepository,
  getExperiencePageDataBySlug as getExperiencePageDataBySlugRepository,
  getExperienceCardDataById as getExperienceCardDataByIdRepository,
  getLatestExperiences as getLatestExperiencesRepository,
  listExperienceSlugs as listExperienceSlugsRepository,
  getSimilarExperiencesByCategory as getSimilarExperiencesByCategoryRepository,
  listExperiencesFilter as listExperiencesFilterRepository,
} from "@/database/repositories";
import searchParamsToValues from "@/database/lib/searchParamsToValues";
import { checkIpRateLimit } from "@/database/lib/rate-limit";
import formatCurrency from "@/ui/lib/localization/formatCurrency";

type NextSearchParams = Record<
  string,
  string | string[] | undefined
>;

const MAX_PAGE_SIZE = 100;
const priceRangeSchema = z.enum(["0-50", "50-100", "100-150", "more-than-150"]);

const paginationSchema = z.object({
  page: z.number().int().positive().max(Number.MAX_SAFE_INTEGER).default(1),
  pageSize: z.number().int().positive().max(MAX_PAGE_SIZE).default(10),
});

export const listExperiencesFilterSchema = z
  .object({
    pagination: paginationSchema.default({
      page: 1,
      pageSize: 10,
    }),
    language: z.enum(Language),
    startDate: z.date().optional(),
    endDate: z.date().optional(),
    spotCount: z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER).optional(),
    cities: z.array(z.string().trim().min(1)).optional(),
    category: z.string().trim().min(1).optional(),
    price: priceRangeSchema.optional(),
  })
  .refine(
    ({ startDate, endDate }) =>
      !startDate || !endDate || startDate <= endDate,
    {
      message: "startDate must be before or equal to endDate.",
      path: ["endDate"],
    },
  );

export type ListExperiencesFilterArgs = z.input<
  typeof listExperiencesFilterSchema
>;



const READ_RATE_LIMIT = 60;
const READ_RATE_WINDOW_MS = 60 * 1000;

async function enforceIpRateLimit(scope: string) {
  const result = await checkIpRateLimit(
    scope,
    READ_RATE_LIMIT,
    READ_RATE_WINDOW_MS,
  );
  if (!result.ok) {
    throw new Error("Too many requests. Please try again later.");
  }
}

export async function searchValuesToExperienceFilters(
  values: z.output<typeof searchSchema>,
): Promise<ListExperiencesFilterArgs> {
  await enforceIpRateLimit("experience-filters-transform");
  const {
    dateRange: { start, end },
    guests: { adults, children },
    where,
    category,
    price,
    page,
  } = values;
  const timeZone = getLocalTimeZone();
  const { getCurrentLocale } = await import("@/ui/lib/i18n/dictionaries");
  return {
    pagination: { page: page ?? 1 },
    spotCount: children + adults,
    cities: where,
    category,
    price,
    language: await getCurrentLocale(),
    startDate: start?.toDate(timeZone),
    endDate: end?.toDate(timeZone),
  } as ListExperiencesFilterArgs;
}

export async function listExperiencesFilter(
  args: ListExperiencesFilterArgs,
) {
  await enforceIpRateLimit("list-experiences-filter");
  const validated = listExperiencesFilterSchema.parse(args);
  return listExperiencesFilterRepository(validated);
}

export async function listExperiencesFromSearchParams(
  searchParams: URLSearchParams | NextSearchParams,
) {
  await enforceIpRateLimit("list-experiences-from-search-params");
  return listExperiencesFilter(await searchValuesToExperienceFilters(searchParamsToValues(searchParams,
     searchSchema)));
}


export async function getExperienceCardDataBySlug(
  slug: string,
  language: Language,
  currency: Currency = Currency.USD,
) {
  await enforceIpRateLimit("experience-card-by-slug");
  const experience = await getExperienceCardDataBySlugRepository(
    slug,
    language,
    currency,
  );
  if (!experience) return null;

  const price = experience.price ?? { amountCents: undefined, currency: undefined };

  return {
    ...experience,
    translation: experience.translation ?? { title: undefined },
    price,
    formattedPrice:
      price.amountCents !== undefined && price.currency
        ? formatCurrency(price.amountCents, price.currency, language)
        : null,
    city: experience.city ?? { name: undefined },
  };
}

export async function getExperienceCardDataById(
  experienceId: number,
  language: Language,
  currency: Currency = Currency.USD,
) {
  const experience = await getExperienceCardDataByIdRepository(
    experienceId,
    language,
    currency,
  );
  if (!experience) {
    throw new Error(`Experience ${experienceId} not found`);
  }

  const price = experience.price ?? { amountCents: undefined, currency: undefined };

  return {
    ...experience,
    price,
    formattedPrice:
      price.amountCents !== undefined && price.currency
        ? formatCurrency(price.amountCents, price.currency, language)
        : null,
    review: experience.review ?? { count: 0, averageRating: 0 },
    image: experience.image ?? { url: "", alt: "" },
  };
}

export async function getExperiencePageDataBySlug(
  slug: string,
  language: Language,
) {
  await enforceIpRateLimit("experience-page-by-slug");
  const experience = await getExperiencePageDataBySlugRepository(slug, language);
  if (!experience) return null;

  return {
    ...experience,
    images: experience.images.map((image) => ({
      ...image,
      alt: image.alt ?? "",
    })),
    reviews: experience.reviews.map((review) => {
      const { user: { profile } } = review;
      const { firstName, lastName } = profile ?? {
        firstName: "",
        lastName: "",
      };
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

export async function getLatestExperiences(language: Language, take: number = 4) {
  await enforceIpRateLimit("latest-experiences");
  const experiences = await getLatestExperiencesRepository(language, take);
  return experiences.map((experience) => {
    const reviewCount = experience._count.reviews;
    const averageRating =
      reviewCount > 0
        ? experience.reviews.reduce(
            (sum: number, review) => sum + review.rating,
            0,
          ) / reviewCount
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
      image: experience.images[0]?.url,
      rating:
        averageRating !== null
          ? `★ ${averageRating.toFixed(2)} (${reviewCount})`
          : undefined,
    };
  });
}

export async function listExperienceSlugs() {
  await enforceIpRateLimit("experience-slugs");
  const experiences = await listExperienceSlugsRepository();
  return experiences.map((experience) => experience.slug);
}

export async function getSimilarExperiencesByCategory(
  slug: string,
  language: Language,
  take: number = 2,
) {
  await enforceIpRateLimit("similar-experiences-by-category");
  const experiences = await getSimilarExperiencesByCategoryRepository(
    slug,
    language,
    take,
  );
  return experiences.map((experience) => {
    const translation = experience.translations[0];
    const image = experience.images[0]?.url;
    const cityName =
      experience.location?.translations[0]?.city?.translations[0]?.name ??
      experience.location?.translations[0]?.name ??
      "";
    const reviewCount = experience._count.reviews;
    const averageRating =
      reviewCount > 0
        ? experience.reviews.reduce(
            (sum: number, review) => sum + review.rating,
            0,
          ) / reviewCount
        : null;

    return {
      id: experience.id,
      slug: experience.slug,
      title: translation?.title ?? "",
      details: cityName,
      image,
      review:
        reviewCount > 0
          ? { averageRating: averageRating!, count: reviewCount }
          : null,
    };
  });
}

export default listExperiencesFilter;