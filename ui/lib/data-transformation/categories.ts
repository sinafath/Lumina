import { getFeaturedCategories } from "@/database/repositories";

function categoriesTransformation(categories: Awaited<ReturnType<typeof getFeaturedCategories>>) {
  return categories.map(({ translations: [name], images: [image], ...rest }) => ({
    title: name,
    image,
    ...rest
  }
  ))
}
export { categoriesTransformation }