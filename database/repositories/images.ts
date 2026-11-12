import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listImages(args: Prisma.ImageFindManyArgs = {}) {
  return prisma.image.findMany(args);
}

export async function getImageById(id: number) {
  return prisma.image.findUnique({ where: { id } });
}

export async function createImage(data: Prisma.ImageCreateArgs["data"]) {
  return prisma.image.create({ data });
}

export async function updateImage(id: number, data: Prisma.ImageUpdateArgs["data"]) {
  return prisma.image.update({ where: { id }, data });
}

export async function deleteImage(id: number) {
  return prisma.image.delete({ where: { id } });
}
