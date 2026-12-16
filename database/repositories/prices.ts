import "server-only";
import prisma from "../prisma/prisma";
import {
  REPOSITORY_CACHE_TAGS,
  revalidateRepositoryCache,
} from "../lib/cache/cache-tags";
import type { Language, Prisma } from "@/database/generated/prisma/client";

export async function listPrices(args: Prisma.PriceFindManyArgs = {}) {
  return prisma.price.findMany(args);
}

export async function getPriceById(id: number) {
  return prisma.price.findUnique({ where: { id } });
}

export async function createPrice(data: Prisma.PriceCreateArgs["data"]) {
  const price = await prisma.price.create({ data });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return price;
}

export async function updatePrice(id: number, data: Prisma.PriceUpdateArgs["data"]) {
  const price = await prisma.price.update({ where: { id }, data });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return price;
}

export async function deletePrice(id: number) {
  const price = await prisma.price.delete({ where: { id } });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return price;
}
