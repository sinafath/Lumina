import "server-only";
import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listAvailabilities(args: Prisma.AvailabilityFindManyArgs = {}) {
  return prisma.availability.findMany(args);
}

export async function getAvailabilityById(id: number) {
  return prisma.availability.findUnique({ where: { id } });
}

export async function createAvailability(data: Prisma.AvailabilityCreateArgs["data"]) {
  return prisma.availability.create({ data });
}

export async function updateAvailability(id: number, data: Prisma.AvailabilityUpdateArgs["data"]) {
  return prisma.availability.update({ where: { id }, data });
}

export async function deleteAvailability(id: number) {
  return prisma.availability.delete({ where: { id } });
}
