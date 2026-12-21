import "server-only";

import { revalidateTag } from "next/cache";

const REPOSITORY_CACHE_TAGS = {
  experiences: "experiences",
  experience: (id: number): `experiences-${number}` => `experiences-${id}`,
  categories: "categories",
  category: (id: number): `categories-${number}` => `categories-${id}`,

  cities: "cities",
  city: (id: number): `cities-${number}` => `cities-${id}`,
} as const;

type ResolveCacheTag<T> = T extends (...args: any[]) => infer R ? R : T;

type RepositoryCacheTag = ResolveCacheTag<
  (typeof REPOSITORY_CACHE_TAGS)[keyof typeof REPOSITORY_CACHE_TAGS]
>;

function revalidateRepositoryCache(...tags: RepositoryCacheTag[]) {
  for (const tag of new Set(tags)) {
    revalidateTag(tag, "max");
  }
}

export {
  REPOSITORY_CACHE_TAGS,
  revalidateRepositoryCache,
};

export type {
  RepositoryCacheTag,
};