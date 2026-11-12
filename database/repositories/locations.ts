import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listLocations(args: Prisma.LocationFindManyArgs = {}) {
  return prisma.location.findMany(args);
}

export async function getLocationById(id: number) {
  return prisma.location.findUnique({ where: { id } });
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
