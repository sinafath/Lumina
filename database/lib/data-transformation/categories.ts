type categories ={
 id: number;
 slug: string;
 translations: {
 name: string;
 }[];
 images: {
 url: string;
 }[];
}[]

function categoriesMapper(categories:categories){
    return categories.map((category) => ({
    id: category?.id,
    slug: category?.slug,
    title: category?.translations[0]?.name,
    image: category?.images[0]?.url,
  }
))
}
export { categoriesMapper}