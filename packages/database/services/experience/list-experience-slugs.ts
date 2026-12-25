import "server-only";
import { withObservability } from "../../lib/observability/with-observability";

import { listExperienceSlugs as listExperienceSlugsRepository } from "@/database/repositories";

async function listExperienceSlugsImpl() {
  return (await listExperienceSlugsRepository()).map(({ slug }) => slug);
}

export const listExperienceSlugs = withObservability(
  { module: "list-experience-slugs", operation: "listExperienceSlugs", layer: "service" },
  listExperienceSlugsImpl,
);

export default listExperienceSlugs;
