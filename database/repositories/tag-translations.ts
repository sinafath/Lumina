import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listTagTranslations(args: Prisma.TagTranslationFindManyArgs = {}) {
  return prisma.tagTranslation.findMany(args);
}

export async function getTagTranslationById(id: number) {
  return prisma.tagTranslation.findUnique({ where: { id } });
}

export async function createTagTranslation(data: Prisma.TagTranslationCreateArgs["data"]) {
  return prisma.tagTranslation.create({ data });
}

export async function updateTagTranslation(id: number, data: Prisma.TagTranslationUpdateArgs["data"]) {
  return prisma.tagTranslation.update({ where: { id }, data });
}

export async function deleteTagTranslation(id: number) {
  return prisma.tagTranslation.delete({ where: { id } });
}
