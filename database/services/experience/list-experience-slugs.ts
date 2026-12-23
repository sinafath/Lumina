import "server-only";

import { enforceIpRateLimit, RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit";
import { listExperienceSlugs as listExperienceSlugsRepository } from "@/database/repositories";

async function listExperienceSlugs() {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.experienceSlugs);
  return (await listExperienceSlugsRepository()).map(({ slug }) => slug);
}

export { listExperienceSlugs };
export default listExperienceSlugs;
