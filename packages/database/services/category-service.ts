import "server-only";
import { withObservability } from "../lib/observability/with-observability";

import type { Language } from "@/database/generated/prisma/client";
import { getFeaturedCategories as getFeaturedCategoriesRepository } from "@/database/repositories";

async function getFeaturedCategoriesImpl (
  language: Language,
  take: number = 4,
) {
  if (!Number.isInteger(take) || take < 1 || take > 10) {
    throw new Error("Invalid take value");
  }
  const categories = await getFeaturedCategoriesRepository(language, take) 
   return categories.map(({ translations: [name], images: [image], ...rest }) => ({
    title: name,
    image,
    ...rest
  }
  ))
}

export const getFeaturedCategories = withObservability(
  { module: "category-service", operation: "getFeaturedCategories", layer: "service" },
  getFeaturedCategoriesImpl,
);

export default getFeaturedCategories;
