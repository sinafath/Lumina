import "server-only";

import type { Language } from "@/database/generated/prisma/client";
import { getFeaturedCategories as getFeaturedCategoriesRepository } from "@/database/repositories";
import { enforceIpRateLimit ,RATE_LIMIT_POLICIES} from "@/database/lib/rate-limit";
import { categoriesTransformation } from "@/ui/lib/data-transformation/categories";

export async function getFeaturedCategories(
  language: Language,
  take: number = 4,
) {
  if (!Number.isInteger(take) || take < 1 || take > 50) {
    throw new Error("Invalid take value");
  }
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.featuredCategories);
  return categoriesTransformation(await getFeaturedCategoriesRepository(language, take)); 
}

export default getFeaturedCategories;