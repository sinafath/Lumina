import prisma from "../prisma/prisma";
import type { Language, Prisma } from "@/database/generated/prisma/client";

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
  return prisma.location.create({ data });
}

export async function updateLocation(id: number, data: Prisma.LocationUpdateArgs["data"]) {
  return prisma.location.update({ where: { id }, data });
}

export async function deleteLocation(id: number) {
  return prisma.location.delete({ where: { id } });
}
