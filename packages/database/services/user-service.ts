import "server-only";

import {
  getProfileByUserId,
  deleteUser,
  getUserById,
  getUserByEmail,
  createUser as createUserRepository,
} from "@/database/repositories";
import type { Prisma } from "@/database/generated/prisma/client";
import type { Locale } from "@/ui/lib/i18n/locales";
import {
  emailTakenError,
} from "../lib/error";
import type { ActionResult } from "@/ui/components/Form/FormAction";
import userNotFoundError from "../lib/error/user-not-found";

export async function getProfile(userId: number) {
  if (!Number.isInteger(userId) || userId <= 0) {
    return null;
  }

  const profile = await getProfileByUserId(userId);

  if (!profile) {
    return null;
  }

  const { firstName, lastName } = profile;

  return { firstName, lastName };
}

export async function deleteUserAccount(userId: number, locale: Locale) {
  if (!Number.isInteger(userId) || userId <= 0) {
    throw new Error("Invalid user id");
  }
  const user = await getUserById(userId);
  if (!user) {
     await userNotFoundError(locale);
  }
  return deleteUser(userId);
}

export async function createUser(
  data: Prisma.UserCreateArgs["data"],
  locale: Locale,
):  Promise<ActionResult<Awaited<ReturnType<typeof createUserRepository>>>> {
  if (data.email) {
    const existing = await getUserByEmail(data.email);

    if (existing) {
      await emailTakenError(locale);
    }
  }

  const user = await createUserRepository(data);

  return {
    success: true,
    data: user,
  };
}