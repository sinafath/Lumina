import "server-only";
import { withObservability } from "../../lib/observability/with-observability";

import { Language } from "@/database/generated/prisma/client";
import { getLatestExperiences as getLatestExperiencesRepository } from "@/database/repositories";

async function getLatestExperiencesImpl(language: Language) {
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

export const getLatestExperiences = withObservability(
  { module: "get-latest-experiences", operation: "getLatestExperiences", layer: "service" },
  getLatestExperiencesImpl,
);

export default getLatestExperiences;
