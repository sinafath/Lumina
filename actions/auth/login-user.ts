"use server";

import { verifyPassword } from "@/database/lib/password";
import { createUserSession } from "@/database/lib/sessions/user-session";
import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { checkRateLimit } from "@/database/lib/rate-limit";
import { getUserByEmail } from "@/database/repositories";
import { loginSchema } from "@/ui/features/Forms/schema/loginSchema";
import type { ActionResult } from "@/ui/components/Form/FormAction";

 async function loginUserAction(values: {
  email: string;
  password: string;
}): Promise<ActionResult> {
  const { dictionary: { auth: { error } } } = await getCurrentActionDictionary();

  const result = loginSchema(error).safeParse(values);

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

  const email = result.data.email.toLowerCase();
  const { password } = result.data;

  const rateLimit = checkRateLimit(`login:${email}`, 5, 15 * 60 * 1000);
  if (!rateLimit.ok) {
    return { success: false, error: "Too many attempts. Please try again later." };
  }

  const user = await getUserByEmail(email);

  if (!user?.passwordHash) {
    return { success: false, error: error.invalidCredentials };
  }

  const isValid = await verifyPassword(user.passwordHash, password);

  if (!isValid) {
    return { success: false, error: error.invalidCredentials };
  }

  await createUserSession({
    userId: String(user.id),
    email: user.email,
    role: user.role,
  });

  return { success: true };
}

export default loginUserAction;
