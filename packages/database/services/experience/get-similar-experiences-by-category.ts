import "server-only";
import { withObservability } from "../../lib/observability/with-observability";

import { Language } from "@/database/generated/prisma/client";
import { getSimilarExperiencesByCategory as getSimilarExperiencesByCategoryRepository } from "@/database/repositories";

async function getSimilarExperiencesByCategoryImpl(
  slug: string,
  language: Language,
) {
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

export const getSimilarExperiencesByCategory = withObservability(
  { module: "get-similar-experiences-by-category", operation: "getSimilarExperiencesByCategory", layer: "service" },
  getSimilarExperiencesByCategoryImpl,
);

export default getSimilarExperiencesByCategory;
