import "server-only";

import { verifyPassword, hashPassword } from "@/database/lib/password";
import { createUserSession } from "@/database/lib/sessions/user-session";
import {
  checkIpRateLimit,
  checkRateLimit,
} from "@/database/lib/rate-limit/rate-limit";
import { RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit/policies";
import { getUserByEmail } from "@/database/repositories";
import { createUser } from "./user-service";
import { loginSchema } from "@/database/schema/loginSchema";
import { signUpSchema } from "@/database/schema/signUpSchema";
import type { ActionResult } from "@/ui/components/Form/FormAction";

type AuthErrorMessages = {
  invalidInput: string;
  invalidCredentials: string;
  emailTaken: string;
  passwordMin: string;
  passwordsDoNotMatch: string;
  nameRequired: string;
  emailRequired: string;
  invalidEmail: string;
  passwordRequired: string;
};

type FieldIssue = {
  path: readonly PropertyKey[];
  message: string;
};

function toFieldErrors(issues: readonly FieldIssue[]) {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of issues) {
    const field = issue.path[0];
    if (typeof field === "string") {
      fieldErrors[field] = [issue.message];
    }
  }
  return fieldErrors;
}

export async function loginUser(
  values: { email: string; password: string },
  messages: AuthErrorMessages,
): Promise<ActionResult> {
  const result = loginSchema(messages).safeParse(values);

  if (!result.success) {
    return {
      success: false,
      error: result.error.issues[0]?.message ?? messages.invalidInput,
      fieldErrors: toFieldErrors(result.error.issues),
    };
  }

  const email = result.data.email.toLowerCase();
  const { password } = result.data;
  const ipRateLimit = await checkIpRateLimit(RATE_LIMIT_POLICIES.loginIp);
  const loginEmailPolicy = RATE_LIMIT_POLICIES.loginEmail;
  const rateLimit = await checkRateLimit(
    `${loginEmailPolicy.scope}:${email}`,
    loginEmailPolicy.limit,
    loginEmailPolicy.windowMs,
  );
  if (!rateLimit.ok || !ipRateLimit.ok) {
    return { success: false, error: "Too many attempts. Please try again later." };
  }

  const user = await getUserByEmail(email);

  if (!user?.passwordHash) {
    return { success: false, error: messages.invalidCredentials };
  }

  const isValid = await verifyPassword(user.passwordHash, password);

  if (!isValid) {
    return { success: false, error: messages.invalidCredentials };
  }

  await createUserSession({
    userId: String(user.id),
    email: user.email,
    role: user.role,
  });

  return { success: true };
}

export async function registerUser(
  values: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
  },
  messages: AuthErrorMessages,
): Promise<ActionResult> {
  const result = signUpSchema(messages).safeParse(values);
  if (!result.success) {
    return {
      success: false,
      error: result.error.issues[0]?.message ?? messages.invalidInput,
      fieldErrors: toFieldErrors(result.error.issues),
    };
  }

  const { firstName, lastName, password } = result.data;
  const email = result.data.email.toLowerCase();

  const registerEmailPolicy = RATE_LIMIT_POLICIES.registerEmail;
  const rateLimit = await checkRateLimit(
    `${registerEmailPolicy.scope}:${email}`,
    registerEmailPolicy.limit,
    registerEmailPolicy.windowMs,
  );
  if (!rateLimit.ok) {
    return { success: false, error: "Too many attempts. Please try again later." };
  }

  const ipRateLimit = await checkIpRateLimit(RATE_LIMIT_POLICIES.registerIp);
  if (!ipRateLimit.ok) {
    return { success: false, error: "Too many attempts. Please try again later." };
  }

  const existingUser = await getUserByEmail(email);

  if (existingUser) {
    return {
      success: false,
      error: messages.emailTaken,
      fieldErrors: { email: [messages.emailTaken] },
    };
  }

  const passwordHash = await hashPassword(password);

  try {
    await createUser({
      email,
      passwordHash,
      profile: {
        create: { firstName, lastName },
      },
    });
  } catch (caughtError) {
    const code =
      typeof caughtError === "object" &&
      caughtError !== null &&
      "code" in caughtError
        ? (caughtError as { code?: string }).code
        : undefined;
    if (code === "P2002") {
      return {
        success: false,
        error: messages.emailTaken,
        fieldErrors: { email: [messages.emailTaken] },
      };
    }
    console.error("registerUser failed", caughtError);
    return { success: false, error: messages.invalidInput };
  }

  return { success: true };
}