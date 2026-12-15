import "server-only";

import type { Language } from "@/database/generated/prisma/client";
import { getFeaturedCategories as getFeaturedCategoriesRepository } from "@/database/repositories";

export async function getFeaturedCategories(
  language: Language,
  take: number = 4,
) {
  const categories = await getFeaturedCategoriesRepository(language, take);
  return categories.map((category) => ({
    id: category.id,
    slug: category.slug,
    title: category.translations[0]?.name ?? "",
    image: category.images[0]?.url,
  }));
}

export default getFeaturedCategories;