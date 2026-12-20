import { cacheTag } from "next/cache";
import { REPOSITORY_CACHE_TAGS, revalidateRepositoryCache } from "../cache-tags";

const { experience, experiences } = REPOSITORY_CACHE_TAGS

function tagExperienceCache(id: number) {
  cacheTag(
    experience(id),
  );
}
function tagExperiencesCache() {
  cacheTag(experiences
  );
}

const revalidateExperienceCache = (id: number) =>
  revalidateRepositoryCache(
    experiences,
    experience(id),
  );

export { revalidateExperienceCache, tagExperiencesCache }
export default tagExperienceCache