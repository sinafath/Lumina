import "server-only";
import prisma from "../prisma/prisma";
import {
  REPOSITORY_CACHE_TAGS,
  revalidateRepositoryCache,
} from "../lib/cache/cache-tags";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listProfiles(args: Prisma.ProfileFindManyArgs = {}) {
  return prisma.profile.findMany(args);
}

export async function getProfileById(id: number) {
  return prisma.profile.findUnique({ where: { id } });
}

export async function createProfile(data: Prisma.ProfileCreateArgs["data"]) {
  const profile = await prisma.profile.create({ data });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return profile;
}

export async function updateProfile(id: number, data: Prisma.ProfileUpdateArgs["data"]) {
  const profile = await prisma.profile.update({ where: { id }, data });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return profile;
}

export async function deleteProfile(id: number) {
  const profile = await prisma.profile.delete({ where: { id } });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return profile;
}
