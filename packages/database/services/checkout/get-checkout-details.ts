import "server-only";
import { withObservability } from "../../lib/observability/with-observability";

import { verifyCheckoutSession } from "@/database/lib/sessions/checkout-session";
import { verifyUserSession } from "@/database/lib/sessions/user-session";




async function getCheckoutGuestDetailsImpl () {
  const [userSession, checkoutSession] = await Promise.all([
    verifyUserSession(),
    verifyCheckoutSession(),
  ]);
  return {
    ...userSession,
    ...checkoutSession
  };
}

export const getCheckoutGuestDetails = withObservability(
  { module: "get-checkout-details", operation: "getCheckoutGuestDetails", layer: "service" },
  getCheckoutGuestDetailsImpl,
);

