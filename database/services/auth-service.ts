
import "server-only";

import { verifyPassword, hashPassword } from "@/database/lib/password";
import { createUserSession } from "@/database/lib/sessions/user-session";
import {
  checkIpRateLimit,
  checkRateLimit,
} from "@/database/lib/rate-limit/rate-limit";
import {
  RATE_LIMIT_POLICIES,
  type RateLimitPolicy,
} from "@/database/lib/rate-limit/policies";
import { getUserByEmail } from "@/database/repositories";
import { createUser } from "./user-service";
import { loginSchema } from "@/database/schema/loginSchema";
import { signUpSchema } from "@/database/schema/signUpSchema";
import type { ActionResult } from "@/ui/components/Form/FormAction";
import type { Dictionary } from "@/ui/lib/i18n/dictionaries";
import schemaError from "../lib/error/zod-errors";
import isPrismaUniqueConstraintError from "../lib/error/prisma-error";

async function checkUserRateLimit(
  emailPolicy: RateLimitPolicy,
  ipPolicy: RateLimitPolicy,
  email: string,
) {
  const [emailResult, ipResult] = await Promise.all([
    checkRateLimit(
      `${emailPolicy.scope}:${email.toLowerCase()}`,
      emailPolicy.limit,
      emailPolicy.windowMs,
    ),
    checkIpRateLimit(ipPolicy),
  ]);

  return {
    isAllowed: emailResult.ok && ipResult.ok,
  };
}

function tooManyAttemptsError(
  message: Dictionary["auth"]["error"]["tooManyAttempts"],
) {
  return {
    code: "RATE_LIMITED" as const,
    success: false,
    error: message,
  };
}

function emailTakenError(
  message: Dictionary["auth"]["error"]["emailTaken"],
) {
  return {
    code: "EMAIL_TAKEN" as const,
    success: false,
    error: message,
    fieldErrors: { email: [message] },
  };
}

function unexpectedError(
  message: Dictionary["auth"]["error"]["unexpected"],
): Awaited<Promise<ActionResult>> {
  return {
    success: false,
    code: "UNEXPECTED" as const,

    error: message,
  };
}

export async function loginUser(
  values: { email: string; password: string },
  messages: Dictionary["auth"]["error"],
): Promise<ActionResult> {
  const {
    invalidInput,
    tooManyAttempts,
    invalidCredentials,
    unexpected,
  } = messages;

  const { success, data, error } = loginSchema(messages).safeParse(values);

  if (!success) {
    return schemaError(error, invalidInput);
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
      return tooManyAttemptsError(tooManyAttempts);
    }

    const user = await getUserByEmail(email);

    if (!user?.passwordHash) {
      return {
        success: false,
        error: invalidCredentials,
      };
    }

    const { role, passwordHash } = user;
    const isValid = await verifyPassword(passwordHash, password);

    if (!isValid) {
      return {
        success: false,
        error: invalidCredentials,
      };
    }

    await createUserSession({
      userId: String(user.id),
      email: user.email,
      role,
    });

    return { success: true };
  } catch (error) {
    return unexpectedError(unexpected);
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
  messages: Dictionary["auth"]["error"],
): Promise<ActionResult> {
  const {
    invalidInput,
    tooManyAttempts,
    emailTaken,
    unexpected,
  } = messages;

  const { success, error, data } = signUpSchema(messages).safeParse(values);

  if (!success) {
    return schemaError(error, invalidInput);
  }

  const { firstName, lastName, password } = data;
  const email = data.email.toLowerCase();
  const { registerEmail, registerIp } = RATE_LIMIT_POLICIES;

  try {
    const { isAllowed } = await checkUserRateLimit(
      registerEmail,
      registerIp,
      email,
    );

    if (!isAllowed) {
      return tooManyAttemptsError(tooManyAttempts);
    }

    const existingUser = await getUserByEmail(email);

    if (existingUser) {
      return emailTakenError(emailTaken);
    }

    const passwordHash = await hashPassword(password);

    await createUser({
      email,
      passwordHash,
      profile: {
        create: { firstName, lastName },
      },
    });

    return { success: true };
  } catch (error) {
    if (isPrismaUniqueConstraintError(error)) {
      return emailTakenError(emailTaken);
    }
    return unexpectedError(unexpected);
  }
}
