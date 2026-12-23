import "server-only";

import { createCheckoutSession, verifyCheckoutSession } from "@/database/lib/sessions/checkout-session";
import { enforceIpRateLimit } from "@/database/lib/rate-limit/rate-limit-guard";
import { RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit/policies";
import { verifyUserSession } from "@/database/lib/sessions/user-session";
import { checkoutDetailsSchema } from "@/database/schema/checkoutDetailsSchema";
import type { ActionResult } from "@/ui/components/Form/FormAction";
import z from "zod";
import { Locale } from "@/ui/lib/i18n/dictionary";



export async function getCheckoutGuestDetails() {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.checkoutGuestDetails);
  const [userSession, checkoutSession] = await Promise.all([
    verifyUserSession(),
    verifyCheckoutSession(),
  ]);
  return {
    ...userSession,
    ...checkoutSession
  };
}

export async function submitCheckoutDetails(
  values: {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    specialRequests: string;
  }, locale: Locale
): Promise<ActionResult> {
  await enforceIpRateLimit(
    RATE_LIMIT_POLICIES.checkoutSubmit,
  );
  const result = (await checkoutDetailsSchema(locale)).safeParse(values);

  if (!result.success) {
    return {
      success: false,
      error: z.treeifyError(result.error).errors[0],
      fieldErrors: result.error.flatten().fieldErrors,
    };
  }

  await createCheckoutSession(result.data);
  return { success: true };
}