import "server-only";
import prisma from "../prisma/prisma";
import {
  REPOSITORY_CACHE_TAGS,
  revalidateRepositoryCache,
} from "../lib/cache/cache-tags";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listImages(args: Prisma.ImageFindManyArgs = {}) {
  return prisma.image.findMany(args);
}

export async function getImageById(id: number) {
  return prisma.image.findUnique({ where: { id } });
}

export async function createImage(data: Prisma.ImageCreateArgs["data"]) {
  const image = await prisma.image.create({ data });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return image;
}

export async function updateImage(id: number, data: Prisma.ImageUpdateArgs["data"]) {
  const image = await prisma.image.update({ where: { id }, data });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return image;
}

export async function deleteImage(id: number) {
  const image = await prisma.image.delete({ where: { id } });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return image;
}
