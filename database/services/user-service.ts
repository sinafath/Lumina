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
import { RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit/policies";
import { Locale } from "@/ui/lib/i18n/locales";
import {
  tooManyAttemptsError,
  isPrismaUniqueConstraintError,
  emailTakenError,
} from "../lib/error";

export async function getProfile(
  userId: number) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.userProfile);
  if (!Number.isInteger(userId) || userId <= 0) {
    return null;
  }
  const profile = await getProfileByUserId(userId);
  if (!profile) {
    return null;
  }
  const { firstName, lastName } = profile
  return {
    firstName,
    lastName,
  };
}

export async function deleteUserAccount(userId: number, locale: Locale) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.deleteUserAccount);
  if (!Number.isInteger(userId) || userId <= 0) {
    throw new Error("Invalid user id");
  }
  const user = await getUserById(userId);
  if (!user) {
    throw new Error("User not found");
  }
  return deleteUser(userId);
}

export async function createUser(data: Prisma.UserCreateArgs["data"], locale: Locale) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.createUser);
  if (data.email) {
    const existing = await getUserByEmail(data.email);
    if (existing) {
      tooManyAttemptsError(locale);
    }
  }
  try {
    return await createUserRepository(data);
  } catch (error) {
    if (isPrismaUniqueConstraintError(error)) {
      emailTakenError(locale);
    }
    throw error;
  }
}