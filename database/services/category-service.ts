import "server-only";

import type { Language } from "@/database/generated/prisma/client";
import { getFeaturedCategories as getFeaturedCategoriesRepository } from "@/database/repositories";
import { checkIpRateLimit } from "@/database/lib/rate-limit";

export async function getFeaturedCategories(
  language: Language,
  take: number = 4,
) {
  const rateLimit = await checkIpRateLimit(
    "featured-categories",
    60,
    60 * 1000,
  );
  if (!rateLimit.ok) {
    throw new Error("Too many requests. Please try again later.");
  }
  const categories = await getFeaturedCategoriesRepository(language, take);
  return categories.map((category) => ({
    id: category.id,
    slug: category.slug,
    title: category.translations[0]?.name ?? "",
    image: category.images[0]?.url,
  }));
}

export default getFeaturedCategories;