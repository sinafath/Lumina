import "server-only";

import {
  getProfileByUserId,
  deleteUser,
  getUserById,
  getUserByEmail,
  createUser as createUserRepository,
} from "@/database/repositories";
import type { Prisma } from "@/database/generated/prisma/client";
import { enforceIpRateLimit } from "@/database/lib/rate-limit/rate-limit-guard";

export async function getProfile(
  userId: number,
) {
  await enforceIpRateLimit("user-profile", 60, 60 * 1000);
  if (!Number.isInteger(userId) || userId <= 0) {
    return null;
  }
  const profile = await getProfileByUserId(userId);
  if (!profile) {
    return null;
  }
  const { firstName, lastName }  = profile
  return {
     firstName ,
    lastName ,
  };
}

export async function deleteUserAccount(userId: number) {
  await enforceIpRateLimit("delete-user-account", 60, 60 * 1000);
  if (!Number.isInteger(userId) || userId <= 0) {
    throw new Error("Invalid user id");
  }
  const user = await getUserById(userId);
  if (!user) {
    throw new Error("User not found");
  }
  return deleteUser(userId);
}

export async function createUser(data: Prisma.UserCreateArgs["data"]) {
  await enforceIpRateLimit("create-user", 60, 60 * 1000);
  if (data.email) {
    const existing = await getUserByEmail(data.email);
    if (existing) {
      throw new Error("Email already in use");
    }
  }
  try {
    return await createUserRepository(data);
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