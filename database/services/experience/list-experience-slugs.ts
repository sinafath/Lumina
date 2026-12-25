import "server-only";

import { listExperienceSlugs as listExperienceSlugsRepository } from "@/database/repositories";

async function listExperienceSlugs() {
  return (await listExperienceSlugsRepository()).map(({ slug }) => slug);
}

export { listExperienceSlugs };
export default listExperienceSlugs;
