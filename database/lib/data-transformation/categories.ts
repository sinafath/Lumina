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
    return categories.map(({images,translations:[{name}],...rest}) => ({
    title: name,
    image: images[0]?.url,
    ...rest
  }
))
}
export { categoriesMapper}