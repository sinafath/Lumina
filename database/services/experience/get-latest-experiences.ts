import "server-only";

import { Language } from "@/database/generated/prisma/client";
import { getLatestExperiences as getLatestExperiencesRepository } from "@/database/repositories";

async function getLatestExperiences(language: Language) {
  const experiences = await getLatestExperiencesRepository(language, 4);
  return experiences.map(({ _count: { reviews: reviewCount },
    location: { translations: [{ city }] }, averageRating,
    translations: [{ title }], ...rest
  }) => {
    return {
      averageRating,
      reviewCount,
      title,
      details: city?.translations?.[0].name,
      rating: averageRating !== null
        ? `★ ${averageRating.toFixed(2)} (${reviewCount})`
        : undefined,
      ...rest
    }
  })
}

export { getLatestExperiences };
export default getLatestExperiences;
