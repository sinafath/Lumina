"use server";

import { withObservability } from "@/database/lib/observability/with-observability";

import { revalidatePath } from "next/cache";
import { deleteUserSession } from "@/database/lib/sessions/user-session";
import { checkIpRateLimit, RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit";
import { tooManyAttemptsErrorAction, unexpectedErrorAction } from "@/database/lib/error";
import { getCurrentCookieDictionary } from "@/shared/cookie-dictionary";
import { ActionResult } from "@/ui/components/Form/FormAction";

async function logoutUserActionImpl(): Promise<ActionResult> {

  const {
    dictionary: {
      auth: {
        success: { logout },
      },
    },
    locale,
  } = await getCurrentCookieDictionary();
  try {
    const { logoutIp } = RATE_LIMIT_POLICIES;
    const { ok } = await checkIpRateLimit(
      logoutIp
    );

    if (!ok) {
      return tooManyAttemptsErrorAction(locale);
    }
    await deleteUserSession();
    revalidatePath("/", "layout");
    return { success: true, message: logout };

  } catch {

    return unexpectedErrorAction(locale);
  }
}

export const logoutUserAction = withObservability(
  { module: "logout-user", operation: "logoutUserAction", layer: "action" },
  logoutUserActionImpl,
);

export default logoutUserAction;
