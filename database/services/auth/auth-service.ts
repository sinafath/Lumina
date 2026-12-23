
import "server-only";

import { verifyPassword, hashPassword } from "@/database/lib/password";
import { createUserSession } from "@/database/lib/sessions/user-session";
import {
  RATE_LIMIT_POLICIES,
} from "@/database/lib/rate-limit/policies";
import { getUserByEmail } from "@/database/repositories";
import { createUser } from "../user-service";
import { loginSchema } from "@/database/schema/loginSchema";
import { signUpSchema } from "@/database/schema/signUpSchema";
import { Locale } from "@/ui/lib/i18n/dictionaries";
import {
  schemaError,
  isPrismaUniqueConstraintError,
  tooManyAttemptsError,
  emailTakenError,
  unexpectedError,
  invalidCredentials,
} from "../../lib/error";
import checkUserRateLimit from "../../lib/rate-limit/services/user";
import type authPromise from "./type";

export async function loginUser(
  values: { email: string; password: string },
  locale: Locale

): authPromise {

  const { success, data, error } = (await loginSchema(locale)).safeParse(values);

  if (!success) {
    return schemaError(error, locale);
  }

  const { loginEmail, loginIp } = RATE_LIMIT_POLICIES;
  const { password } = data;
  const email = data.email.toLowerCase();

  try {
    const { isAllowed } = await checkUserRateLimit(
      loginEmail,
      loginIp,
      email,
    );
    if (!isAllowed) {
      return tooManyAttemptsError(locale);
    }
    const user = await getUserByEmail(email);
    if (!user?.passwordHash) {
      return invalidCredentials(locale);
    }

    const { role, passwordHash } = user;
    const isValid = await verifyPassword(passwordHash, password);

    if (!isValid) {
      return invalidCredentials(locale)
    }

    await createUserSession({
      userId: String(user.id),
      email: user.email,
      role,
    });

    return { success: true };
  } catch (error) {
    throw await unexpectedError(locale);
  }
}

export async function registerUser(
  values: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
  },
  locale: Locale
) : authPromise{

  const { success, error, data } = (await signUpSchema(locale)).safeParse(values);

  if (!success) {
    return schemaError(error, locale);
  }

  const { firstName, lastName, password, email } = data;
  const { registerEmail, registerIp } = RATE_LIMIT_POLICIES;

  try {
    const { isAllowed } = await checkUserRateLimit(
      registerEmail,
      registerIp,
      email,
    );

    if (!isAllowed) {
      return tooManyAttemptsError(locale);
    }

    const existingUser = await getUserByEmail(email);

    if (existingUser) {
      return emailTakenError(locale);
    }

    const passwordHash = await hashPassword(password);

    await createUser({
      email,
      passwordHash,
      profile: {
        create: { firstName, lastName },
      },
    }, locale);

    return { success: true };
  } catch (error) {
    if (isPrismaUniqueConstraintError(error)) {
      throw await emailTakenError(locale);
    }
    throw await unexpectedError(locale);
  }
}
