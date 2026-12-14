import "server-only";
import prisma from "../prisma/prisma";
import {
  REPOSITORY_CACHE_TAGS,
  revalidateRepositoryCache,
} from "../lib/cache-tags";
import type { Prisma } from "@/database/generated/prisma/client";


export async function getUserById(id: number) {
  return prisma.user.findUnique({ where: { id } });
}

export async function getUserWithProfileById(id: number) {
  return prisma.user.findUnique({
    where: { id },
    include: { profile: true },
  });
}

export async function getProfileByUserId(
  id: number,
): Promise<{ firstName: string; lastName: string }> {
  const user = await prisma.user.findUnique({
    where: { id },
    include: { profile: true },
  });
  if (!user) return { firstName: "", lastName: "" };
  const { profile } = user;
  if (!profile) return { firstName: "", lastName: "" };
  const { firstName, lastName } = profile;
  return { firstName: firstName ?? "", lastName: lastName ?? "" };
}

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } });
}

export async function createUser(data: Prisma.UserCreateArgs["data"]) {
  // data should contain email and optional profile relation data
  const user = await prisma.user.create({ data });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return user;
}

export async function upsertUserByEmail(
  email: string,
  firstName?: string,
  lastName?: string,
  avatarUrl?: string,
) {
  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      profile: {
        create: {
          firstName,
          lastName,
          avatar: avatarUrl ? { create: { url: avatarUrl } } : undefined,
        },
      },
    },
  });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return user;
}

export async function updateUser(id: number, data: Prisma.UserUpdateArgs["data"]) {
  const user = await prisma.user.update({ where: { id }, data });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return user;
}

export async function deleteUser(id: number) {
  const user = await prisma.user.delete({ where: { id } });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return user;
}
