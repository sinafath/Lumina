"use server";

import { withObservability } from "@/database/lib/observability/with-observability";

import { registerUser } from "@/database/services";
import type { ActionResult } from "@/ui/components/Form/FormAction";
import { getCurrentCookieDictionary } from "@/shared/cookie-dictionary";
import { RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit";
import checkUserRateLimit from "@/database/lib/rate-limit/services/user";
import {
  schemaErrorAction,
  tooManyAttemptsErrorAction,
  unexpectedErrorAction,
} from "@/database/lib/error";
import { signUpSchema } from "@/database/lib/schema/signUpSchema";
import AppError from "@/database/lib/error/AppError";

async function registerUserActionImpl(values: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}): Promise<ActionResult> {
  const { dictionary, locale } =
    await getCurrentCookieDictionary()
  const { auth: { success: { register } } } = dictionary
  try {
    const result = (await signUpSchema(dictionary)).safeParse(values);
    if (!result.success) {
      return schemaErrorAction(result.error, locale);
    }
    const { registerEmail, registerIp } = RATE_LIMIT_POLICIES;
    const { email } = result.data;
    const { isAllowed } = await checkUserRateLimit(
      registerEmail,
      registerIp,
      email,
    );

    if (!isAllowed) {
      return tooManyAttemptsErrorAction(locale);
    }
    const user = await registerUser(result.data, locale);

    if (!user?.success) {
      return unexpectedErrorAction(locale);
    }
    
    return { success: true, message: register };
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

export const registerUserAction = withObservability(
  { module: "register-user", operation: "registerUserAction", layer: "action" },
  registerUserActionImpl,
);

export default registerUserAction;
