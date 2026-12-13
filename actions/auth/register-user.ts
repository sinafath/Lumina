"use server";

import { hashPassword } from "@/database/lib/password";
import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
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
        create: { name: `${firstName} ${lastName}`.trim() },
      },
    });
  } catch {
    return { success: false, error: error.emailTaken };
  }

  return { success: true };
}

export default registerUserAction;
