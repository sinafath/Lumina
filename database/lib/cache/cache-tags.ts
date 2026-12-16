import "server-only";
import { cacheTag, revalidateTag } from "next/cache";

 const REPOSITORY_CACHE_TAGS = {
  experiences: "experiences",
  categories: "categories",
  cities: "cities",
} as const;

const revalidateById= (name:RepositoryCacheTag,id:number)=>  revalidateTag(`${name}-${id.toString()}`, "max")
const cacheById= (name:RepositoryCacheTag,id:number)=>  cacheTag(`${name}-${id.toString()}`)
const cacheExperiencesById= (id:number)=>  cacheById(REPOSITORY_CACHE_TAGS.experiences,id)
const revalidateExperiencesById= (id:number)=>  revalidateById(REPOSITORY_CACHE_TAGS.experiences,id)

type RepositoryCacheTag =
  (typeof REPOSITORY_CACHE_TAGS)[keyof typeof REPOSITORY_CACHE_TAGS];

function revalidateRepositoryCache(...tags: RepositoryCacheTag[]) {
  for (const tag of tags) {
    revalidateTag(tag, "max");
  }
}

export {
  REPOSITORY_CACHE_TAGS,
  cacheExperiencesById,
  revalidateExperiencesById,
  revalidateById,
  revalidateRepositoryCache,
  cacheById
}