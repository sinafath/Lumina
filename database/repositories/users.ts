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
  if (data.email) {
    const existing = await getUserByEmail(data.email);
    if (existing) {
      throw new Error("Email already in use");
    }
  }
  try {
    return await prisma.user.create({ data });
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: string }).code === "P2002"
    ) {
      throw new Error("Email already in use");
    }
    throw error;
  }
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

// Handle related bookings before deleting the user (cascade-safe).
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