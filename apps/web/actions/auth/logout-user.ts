"use server";

import { revalidatePath } from "next/cache";
import { deleteUserSession } from "@/database/lib/sessions/user-session";
import { checkIpRateLimit, RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit";
import { tooManyAttemptsErrorAction, unexpectedErrorAction } from "@/database/lib/error";
import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { ActionResult } from "@/ui/components/Form/FormAction";

async function logoutUserAction(): Promise<ActionResult> {

  const {
    dictionary: {
      auth: {
        success: { logout },
      },
    },
    locale,
  } = await getCurrentActionDictionary();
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

export default logoutUserAction;
