import "server-only";

import type { Language } from "@/database/generated/prisma/client";
import { getFeaturedCategories as getFeaturedCategoriesRepository } from "@/database/repositories";
import { enforceIpRateLimit ,RATE_LIMIT_POLICIES} from "@/database/lib/rate-limit";

export async function getFeaturedCategories(
  language: Language,
  take: number = 4,
) {
  if (!Number.isInteger(take) || take < 1 || take > 10) {
    throw new Error("Invalid take value");
  }
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.featuredCategories);
  const categories = await getFeaturedCategoriesRepository(language, take) 
   return categories.map(({ translations: [name], images: [image], ...rest }) => ({
    title: name,
    image,
    ...rest
  }
  ))
}

export default getFeaturedCategories;