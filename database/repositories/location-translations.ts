import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listLocationTranslations(args: Prisma.LocationTranslationFindManyArgs = {}) {
  return prisma.locationTranslation.findMany(args);
}

export async function getLocationTranslationById(id: number) {
  return prisma.locationTranslation.findUnique({ where: { id } });
}

export async function createLocationTranslation(data: Prisma.LocationTranslationCreateArgs["data"]) {
  return prisma.locationTranslation.create({ data });
}

export async function updateLocationTranslation(id: number, data: Prisma.LocationTranslationUpdateArgs["data"]) {
  return prisma.locationTranslation.update({ where: { id }, data });
}

export async function deleteLocationTranslation(id: number) {
  return prisma.locationTranslation.delete({ where: { id } });
}
