import prisma from "../prisma/prisma";
import { cacheTag } from "next/cache";
import type { Language, Prisma } from "@/database/generated/prisma/client";
import {
  REPOSITORY_CACHE_TAGS,
  revalidateRepositoryCache,
} from "../lib/cache-tags";

type ListLocationsArgs = Omit<Prisma.LocationFindManyArgs, "where"> & {
  language?: Language;
  where?: Prisma.LocationWhereInput;
};

export async function listLocations({ language, where, ...args }: ListLocationsArgs = {}) {
  return prisma.location.findMany({
    ...args,
    where: language
      ? { AND: [where ?? {}, { translations: { some: { language } } }] }
      : where,
    include: {
      translations: language ? { where: { language } } : true,
    },
  });
}

export async function getLocationById(id: number, language?: Language) {
  return prisma.location.findUnique({
    where: {
      id,
      ...(language ? { translations: { some: { language } } } : {}),
    },
    include: {
      translations: language ? { where: { language } } : true,
    },
  });
}

export async function getCities(query: string, language: Language) {
  "use cache";
  cacheTag(REPOSITORY_CACHE_TAGS.cities);
  return prisma.city.findMany({
    where: {
      translations: {
        some: {
          language,
          name: { contains: query, mode: "insensitive" },
        },
      },
    },
    include: {
      translations: { where: { language: { in: [language, "en"] } } },
    },
  });
}

export async function createLocation(data: Prisma.LocationCreateArgs["data"]) {
  const location = await prisma.location.create({ data });
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.cities,
    REPOSITORY_CACHE_TAGS.experiences,
  );
  return location;
}

export async function updateLocation(id: number, data: Prisma.LocationUpdateArgs["data"]) {
  const location = await prisma.location.update({ where: { id }, data });
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.cities,
    REPOSITORY_CACHE_TAGS.experiences,
  );
  return location;
}

export async function deleteLocation(id: number) {
  const location = await prisma.location.delete({ where: { id } });
  revalidateRepositoryCache(
    REPOSITORY_CACHE_TAGS.cities,
    REPOSITORY_CACHE_TAGS.experiences,
  );
  return location;
}
