import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

/**
 * User helpers
 */

export async function getUserById(id: number) {
  return prisma.user.findUnique({ where: { id }, 
    include: { profile: true, experiences: true } });
}

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email },
     include: { profile: true } });
}

export async function createUser(data: Prisma.UserCreateArgs["data"]) {
  // data should contain email and optional profile relation data
  return prisma.user.create({ data, include: { profile: true } });
}

export async function updateUser(id: number, data: Prisma.UserUpdateArgs["data"]) {
  return prisma.user.update({ where: { id }, data });
}

export async function deleteUser(id: number) {
  return prisma.user.delete({ where: { id } });
}
