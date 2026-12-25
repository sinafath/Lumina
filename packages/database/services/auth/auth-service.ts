
import "server-only";
import { withObservability } from "../../lib/observability/with-observability";

import { verifyPassword, hashPassword } from "@/database/lib/password";
import { createUserSession } from "@/database/lib/sessions/user-session";
import { getUserByEmail } from "@/database/repositories";
import { createUser } from "../user-service";
import { Locale } from "@/shared/i18n/dictionaries";
import {
  isPrismaUniqueConstraintError,
  emailTakenError,
  unexpectedError,
  invalidCredentials,
} from "../../lib/error";
import AppError from "@/database/lib/error/AppError";
import { ActionResult } from "@/types";

import {
  createUser as createUserRepository,
} from "@/database/repositories";

async function loginUserImpl<data> (
  values: { email: string; password: string },
  locale: Locale,
): Promise<ActionResult<data> | undefined> {
  const { email, password } = values;

  try {
    const user = await getUserByEmail(email);

    if (!user?.passwordHash) {
       await invalidCredentials(locale);
      return
    }

    const { role, passwordHash } = user;
    const isValid = await verifyPassword(passwordHash, password);

    if (!isValid) {
      await invalidCredentials(locale);
      
    }
    await createUserSession({
      userId: String(user.id),
      email: user.email,
      role,
    });

    return { success: true };
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    await unexpectedError(locale);
  }
}
async function registerUserImpl (
  data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
  },
  locale: Locale,
) :Promise<ActionResult<Awaited<ReturnType<typeof createUserRepository>>> | undefined> {
  const { firstName, lastName, password, email } = data;
  try {
    const existingUser = await getUserByEmail(email);

    if (existingUser) {
      await emailTakenError(locale);

    }
    const passwordHash = await hashPassword(password);
    return await createUser(
      {
        email,
        passwordHash,
        profile: {
          create: { firstName, lastName },
        },
      },
      locale,
    );
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }
    if (isPrismaUniqueConstraintError(error)) {
      await emailTakenError(locale);
    }

    await unexpectedError(locale);
  }
}

export const loginUser = withObservability(
  { module: "auth-service", operation: "loginUser", layer: "service" },
  loginUserImpl,
);

export const registerUser = withObservability(
  { module: "auth-service", operation: "registerUser", layer: "service" },
  registerUserImpl,
);

