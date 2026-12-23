import "server-only";

import { Language } from "@/database/generated/prisma/client";
import { enforceIpRateLimit, RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit";
import { getLatestExperiences as getLatestExperiencesRepository } from "@/database/repositories";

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

export { getLatestExperiences };
export default getLatestExperiences;
