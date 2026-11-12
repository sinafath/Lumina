import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listProfiles(args: Prisma.ProfileFindManyArgs = {}) {
  return prisma.profile.findMany(args);
}

export async function getProfileById(id: number) {
  return prisma.profile.findUnique({ where: { id } });
}

export async function createProfile(data: Prisma.ProfileCreateArgs["data"]) {
  return prisma.profile.create({ data });
}

export async function updateProfile(id: number, data: Prisma.ProfileUpdateArgs["data"]) {
  return prisma.profile.update({ where: { id }, data });
}

export async function deleteProfile(id: number) {
  return prisma.profile.delete({ where: { id } });
}
