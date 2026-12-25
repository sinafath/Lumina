
"use server";

import { loginUser } from "@/database/services";
import type { ActionResult } from "@/ui/components/Form/FormAction";
import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit";
import checkUserRateLimit from "@/database/lib/rate-limit/services/user";
import {
  schemaErrorAction,
  tooManyAttemptsErrorAction,
  unexpectedErrorAction,
} from "@/database/lib/error";
import { loginSchema } from "@/database/lib/schema/loginSchema";
import AppError from "@/database/lib/error/AppError";

async function loginUserAction(values: {
  email: string;
  password: string;
}): Promise<ActionResult> {
  const {
    dictionary,
    locale,
  } = await getCurrentActionDictionary();
  const {
    auth: {
      success: { login },
    },
  } = dictionary
  try {
    const result = (await loginSchema(dictionary)).safeParse(values);

    if (!result.success) {
      return schemaErrorAction(result.error, locale);
    }

    const { loginEmail, loginIp } = RATE_LIMIT_POLICIES;
    const { email } = result.data;

    const { isAllowed } = await checkUserRateLimit(
      loginEmail,
      loginIp,
      email,
    );

    if (!isAllowed) {
      return tooManyAttemptsErrorAction(locale);
    }

    const user = await loginUser(result.data, locale);

    if (!user?.success) {
      return unexpectedErrorAction(locale);
    }

    return { success: true, message: login };
  } catch (error) {
    if (error instanceof AppError) {
      return {
        success: false,
        code: error.code,
        error: error.message,
      };
    }

    return unexpectedErrorAction(locale);
  }
}

export default loginUserAction;
