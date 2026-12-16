import "server-only";

import type { Language } from "@/database/generated/prisma/client";
import { getFeaturedCategories as getFeaturedCategoriesRepository } from "@/database/repositories";
import { enforceIpRateLimit } from "@/database/lib/rate-limit/rate-limit-guard";
import { RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit/policies";

export async function getFeaturedCategories(
  language: Language,
  take: number = 4,
) {
  if (!Number.isInteger(take) || take < 1 || take > 50) {
    throw new Error("Invalid take value");
  }
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.featuredCategories);
  const categories = await getFeaturedCategoriesRepository(language, take);
  return categories.map((category) => ({
    id: category.id,
    slug: category.slug,
    title: category.translations[0]?.name ?? "",
    image: category.images[0]?.url,
  }));
}

export default getFeaturedCategories;