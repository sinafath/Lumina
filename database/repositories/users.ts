import "server-only";
import prisma from "../prisma/prisma";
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
) {
  const user = await prisma.user.findUnique({
    where: { id },
    include: { profile: true },
  });
  if (!(user?.profile)) return null;
  return user.profile;
}

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } });
}

export async function createUser(data: Prisma.UserCreateArgs["data"]) {
  return prisma.user.create({ data });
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
  return user;
}

export async function updateUser(id: number, data: Prisma.UserUpdateArgs["data"]) {
  const user = await prisma.user.update({ where: { id }, data });
  return user;
}

export async function deleteUser(id: number) {
  return prisma.$transaction(async (tx) => {
    const bookings = await tx.booking.findMany({
      where: { userId: id },
      select: { id: true },
    });
    const bookingIds = bookings.map((b) => b.id);
    if (bookingIds.length > 0) {
      await tx.payment.deleteMany({ where: { bookingId: { in: bookingIds } } });
      await tx.booking.deleteMany({ where: { userId: id } });
    }
    return tx.user.delete({ where: { id } });
  });
}