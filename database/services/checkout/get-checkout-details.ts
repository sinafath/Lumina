import "server-only";

import { createCheckoutSession, verifyCheckoutSession } from "@/database/lib/sessions/checkout-session";
import { verifyUserSession } from "@/database/lib/sessions/user-session";




export async function getCheckoutGuestDetails() {
  const [userSession, checkoutSession] = await Promise.all([
    verifyUserSession(),
    verifyCheckoutSession(),
  ]);
  return {
    ...userSession,
    ...checkoutSession
  };
}
