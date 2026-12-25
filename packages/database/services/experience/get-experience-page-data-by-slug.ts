import "server-only";
import { withObservability } from "../../lib/observability/with-observability";

import { Language } from "@/database/generated/prisma/client";
import { getExperiencePageDataBySlug as getExperiencePageDataBySlugRepository } from "@/database/repositories";

async function getExperiencePageDataBySlugImpl(
  slug: string,
  language: Language,
) {
  const experience = await getExperiencePageDataBySlugRepository(slug, language);
  if (!experience) return null
  const {
    reviews,
    location: { translations: [translation] },
    ...rest
  } = experience
  return {
    ...rest,
    reviews: reviews.map(
      ({ user: { profile: { firstName, lastName } }, ...rest }) => ({
        firstName,
        lastName,
        ...rest,
      }),
    ),
    location: translation,
  }
}

export const getExperiencePageDataBySlug = withObservability(
  { module: "get-experience-page-data-by-slug", operation: "getExperiencePageDataBySlug", layer: "service" },
  getExperiencePageDataBySlugImpl,
);

export default getExperiencePageDataBySlug;
