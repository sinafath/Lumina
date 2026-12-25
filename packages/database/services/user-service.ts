import "server-only";
import { withObservability } from "../lib/observability/with-observability";

import {
  getProfileByUserId,
  deleteUser,
  getUserById,
  getUserByEmail,
  createUser as createUserRepository,
} from "@/database/repositories";
import type { Prisma } from "@/database/generated/prisma/client";
import type { Locale } from "@/shared/i18n/locales";
import {
  emailTakenError,
} from "../lib/error";
import type { ActionResult } from "@/types";
import userNotFoundError from "../lib/error/user-not-found";

async function getProfileImpl (userId: number) {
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

async function deleteUserAccountImpl (userId: number, locale: Locale) {
  if (!Number.isInteger(userId) || userId <= 0) {
    throw new Error("Invalid user id");
  }
  const user = await getUserById(userId);
  if (!user) {
     await userNotFoundError(locale);
  }
  return deleteUser(userId);
}

async function createUserImpl (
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

export const getProfile = withObservability(
  { module: "user-service", operation: "getProfile", layer: "service" },
  getProfileImpl,
);

export const deleteUserAccount = withObservability(
  { module: "user-service", operation: "deleteUserAccount", layer: "service" },
  deleteUserAccountImpl,
);

export const createUser = withObservability(
  { module: "user-service", operation: "createUser", layer: "service" },
  createUserImpl,
);

