import "server-only";
import { withObservability } from "../lib/observability/with-observability";
import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

async function getUserByIdImpl (id: number) {
  return prisma.user.findUnique({ where: { id } });
}

async function getUserWithProfileByIdImpl (id: number) {
  return prisma.user.findUnique({
    where: { id },
    include: { profile: true },
  });
}

async function getProfileByUserIdImpl (
  id: number,
) {
  const user = await prisma.user.findUnique({
    where: { id },
    include: { profile: true },
  });
  if (!user) return null;
  return user.profile;
}

async function getUserByEmailImpl (email: string) {
  return prisma.user.findUnique({ where: { email } });
}

async function createUserImpl (data: Prisma.UserCreateArgs["data"]) {
  return prisma.user.create({ data });
}

async function upsertUserByEmailImpl (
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

async function updateUserImpl (id: number, data: Prisma.UserUpdateArgs["data"]) {
  const user = await prisma.user.update({ where: { id }, data });
  return user;
}

async function deleteUserImpl (id: number) {
  return prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({
      where: { id },
      select: { profileId: true, profile: { select: { avatarId: true } } },
    });
    if (!user) {
      throw new Error("User not found");
    }
    const ownedExperiences = await tx.experience.findMany({
      where: { ownerId: id },
      select: { id: true },
    });
    const ownedExperienceIds = ownedExperiences.map((e) => e.id);

    const bookings = await tx.booking.findMany({
      where: {
        OR: [
          { userId: id },
          { experienceId: { in: ownedExperienceIds } },
        ],
      },
      select: { id: true },
    });
    const bookingIds = bookings.map((b) => b.id);

    if (bookingIds.length > 0) {
      await tx.payment.deleteMany({ where: { bookingId: { in: bookingIds } } });
    }
    await tx.booking.deleteMany({
      where: {
        OR: [
          { userId: id },
          { experienceId: { in: ownedExperienceIds } },
        ],
      },
    });
    await tx.review.deleteMany({
      where: {
        OR: [
          { userId: id },
          { experienceId: { in: ownedExperienceIds } },
        ],
      },
    });
    await tx.bookmark.deleteMany({
      where: {
        OR: [
          { userId: id },
          { experienceId: { in: ownedExperienceIds } },
        ],
      },
    });
    await tx.image.deleteMany({
      where: { experienceId: { in: ownedExperienceIds } },
    });
    await tx.availability.deleteMany({
      where: { experienceId: { in: ownedExperienceIds } },
    });
    await tx.price.deleteMany({
      where: { experienceId: { in: ownedExperienceIds } },
    });
    await tx.experienceTimeline.deleteMany({
      where: { experienceId: { in: ownedExperienceIds } },
    });
    await tx.experienceFeatureAssignment.deleteMany({
      where: { experienceId: { in: ownedExperienceIds } },
    });
    await tx.experience.deleteMany({
      where: { id: { in: ownedExperienceIds } },
    });

    const deletedUser = await tx.user.delete({ where: { id } });
    await tx.profile.deleteMany({ where: { id: user.profileId } });
    if (user.profile.avatarId) {
      await tx.image.deleteMany({ where: { id: user.profile.avatarId } });
    }

    return deletedUser;
  });
}

export const getUserById = withObservability(
  { module: "users", operation: "getUserById", layer: "repository" },
  getUserByIdImpl,
);

export const getUserWithProfileById = withObservability(
  { module: "users", operation: "getUserWithProfileById", layer: "repository" },
  getUserWithProfileByIdImpl,
);

export const getProfileByUserId = withObservability(
  { module: "users", operation: "getProfileByUserId", layer: "repository" },
  getProfileByUserIdImpl,
);

export const getUserByEmail = withObservability(
  { module: "users", operation: "getUserByEmail", layer: "repository" },
  getUserByEmailImpl,
);

export const createUser = withObservability(
  { module: "users", operation: "createUser", layer: "repository" },
  createUserImpl,
);

export const upsertUserByEmail = withObservability(
  { module: "users", operation: "upsertUserByEmail", layer: "repository" },
  upsertUserByEmailImpl,
);

export const updateUser = withObservability(
  { module: "users", operation: "updateUser", layer: "repository" },
  updateUserImpl,
);

export const deleteUser = withObservability(
  { module: "users", operation: "deleteUser", layer: "repository" },
  deleteUserImpl,
);

