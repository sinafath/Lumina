"use server";

import { hashPassword } from "@/database/lib/password";
import { Prisma } from "@/database/generated/prisma/client";
import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { checkRateLimit } from "@/database/lib/rate-limit";
import { createUser, getUserByEmail } from "@/database/repositories";
import { signUpSchema } from "@/ui/features/Forms/schema/signUpSchema";
import type { ActionResult } from "@/ui/components/Form/FormAction";

async function registerUserAction(values: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}): Promise<ActionResult> {
  const {
    dictionary: {
      auth: { error },
    },
  } = await getCurrentActionDictionary();

  const result = signUpSchema(error).safeParse(values);
  if (!result.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string") {
        fieldErrors[field] = [issue.message];
      }
    }
    return {
      success: false,
      error: result.error.issues[0]?.message ?? error.invalidInput,
      fieldErrors,
    };
  }

  const { firstName, lastName, password } = result.data;
  const email = result.data.email.toLowerCase();

  const rateLimit = checkRateLimit(`register:${email}`, 5, 15 * 60 * 1000);
  if (!rateLimit.ok) {
    return { success: false, error: "Too many attempts. Please try again later." };
  }

  const existingUser = await getUserByEmail(email);

  if (existingUser) {
    return {
      success: false,
      error: error.emailTaken,
      fieldErrors: { email: [error.emailTaken] },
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
    if (
      caughtError instanceof Prisma.PrismaClientKnownRequestError &&
      caughtError.code === "P2002"
    ) {
      return { success: false, error: error.emailTaken, fieldErrors: { email: [error.emailTaken] } };
    }
    console.error("registerUserAction failed", caughtError);
    return { success: false, error: error.invalidInput };
  }

  return { success: true };
}

export default registerUserAction;
