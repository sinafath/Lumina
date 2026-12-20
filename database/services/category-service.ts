import "server-only";

import type { Language } from "@/database/generated/prisma/client";
import { getFeaturedCategories as getFeaturedCategoriesRepository } from "@/database/repositories";
import { enforceIpRateLimit ,RATE_LIMIT_POLICIES} from "@/database/lib/rate-limit";
import { categoriesMapper } from "../lib/data-transformation";

export async function getFeaturedCategories(
  language: Language,
  take: number = 4,
) {
  if (!Number.isInteger(take) || take < 1 || take > 50) {
    throw new Error("Invalid take value");
  }
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.featuredCategories);
  return categoriesMapper(await getFeaturedCategoriesRepository(language, take)); 
}

export default getFeaturedCategories;