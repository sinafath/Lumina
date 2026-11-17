import prisma from "../prisma/prisma";
import type { Language, Prisma } from "@/database/generated/prisma/client";

export async function listPrices(args: Prisma.PriceFindManyArgs = {}) {
  return prisma.price.findMany(args);
}

export async function getPriceById(id: number) {
  return prisma.price.findUnique({ where: { id } });
}

export async function getPriceByExperienceId(
  experienceId: number,
  language: Language,
  currency: string,
) {
  return prisma.price.findFirst({
    where: {
      experienceId,
      currency,
      experience: {
        is: {
          translations: {
            some: { language },
          },
        },
      },
    },
  });
}

export async function createPrice(data: Prisma.PriceCreateArgs["data"]) {
  return prisma.price.create({ data });
}

export async function updatePrice(id: number, data: Prisma.PriceUpdateArgs["data"]) {
  return prisma.price.update({ where: { id }, data });
}

export async function deletePrice(id: number) {
  return prisma.price.delete({ where: { id } });
}
