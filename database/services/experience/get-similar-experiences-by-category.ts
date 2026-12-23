import "server-only";

import { Language } from "@/database/generated/prisma/client";
import { enforceIpRateLimit, RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit";
import { getSimilarExperiencesByCategory as getSimilarExperiencesByCategoryRepository } from "@/database/repositories";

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

export { getSimilarExperiencesByCategory };
export default getSimilarExperiencesByCategory;
