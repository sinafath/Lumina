import "server-only";

import { getFeaturedCategories as getFeaturedCategoriesRepository } from "@/database/repositories";

export async function getFeaturedCategories(
  language: any,
  take: number = 4,
) {
  const categories = await getFeaturedCategoriesRepository(language, take);
  return categories.map((category: any) => ({
    id: category.id,
    slug: category.slug,
    title: category.translations[0]?.name ?? "",
    image: category.images[0]?.url,
  }));
}

export default getFeaturedCategories;