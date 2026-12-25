import "server-only";

import { Language } from "@/database/generated/prisma/client";
import { getExperiencePageDataBySlug as getExperiencePageDataBySlugRepository } from "@/database/repositories";

async function getExperiencePageDataBySlug(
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

export { getExperiencePageDataBySlug };
export default getExperiencePageDataBySlug;
