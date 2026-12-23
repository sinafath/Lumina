import "server-only";

import { Language } from "@/database/generated/prisma/client";
import { enforceIpRateLimit, RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit";
import { getExperiencePageDataBySlug as getExperiencePageDataBySlugRepository } from "@/database/repositories";

async function getExperiencePageDataBySlug(
  slug: string,
  language: Language,
) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.experiencePageBySlug);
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

export { getExperiencePageDataBySlug };
export default getExperiencePageDataBySlug;
