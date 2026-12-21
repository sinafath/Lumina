import "server-only";

import { createCheckoutSession, verifyCheckoutSession } from "@/database/lib/sessions/checkout-session";
import { checkIpRateLimit } from "@/database/lib/rate-limit/rate-limit";
import { enforceIpRateLimit } from "@/database/lib/rate-limit/rate-limit-guard";
import { RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit/policies";
import { verifyUserSession } from "@/database/lib/sessions/user-session";
import { checkoutDetailsSchema } from "@/database/schema/checkoutDetailsSchema";
import type { ActionResult } from "@/ui/components/Form/FormAction";
import { getProfile } from "../user-service";
import z from "zod";



export async function getCheckoutGuestDetails(): Promise<{
  firstName: string | undefined;
  lastName: string | undefined;
  phoneNumber: string | undefined;
  specialRequests: string | undefined;
  userId?: string | undefined;
  email?: string | undefined;
  role?: "USER" | "ADMIN" | "HOST" | undefined;
}> {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.checkoutGuestDetails);
  const userSession = await verifyUserSession();
  const checkoutSession = await verifyCheckoutSession();
  if (!userSession && !checkoutSession) {
    return {
      firstName: undefined,
      lastName: undefined,
      phoneNumber: undefined,
      specialRequests: undefined
    }
  }
  if (!userSession) checkoutSession;
  if (!checkoutSession) userSession ?? {};
  return { ...userSession, ...checkoutSession }
}

export async function submitCheckoutDetails(
  values: {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    specialRequests: string;
  },
  requiredField: string,
): Promise<ActionResult> {
  await enforceIpRateLimit(
    RATE_LIMIT_POLICIES.checkoutSubmit,
  );

  const result = checkoutDetailsSchema(requiredField).safeParse(values);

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