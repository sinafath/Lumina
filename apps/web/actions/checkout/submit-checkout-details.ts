"use server";

import { withObservability } from "@/database/lib/observability/with-observability";

import getCurrentLocale, { getCurrentCookieDictionary } from "@/shared/cookie-dictionary";
import { createCheckoutSession } from "@/database/lib/sessions/checkout-session";
import { checkoutDetailsSchema } from "@/database/lib/schema/checkoutDetailsSchema";
import type { ActionResult } from "@/ui/components/Form/FormAction";
import { redirect } from "next/navigation";
import z from "zod";



export async function submitCheckoutDetailsActionImpl(
  searchUrl: string,
  values: {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    specialRequests: string;
  },
): Promise<ActionResult> {
  const result = checkoutDetailsSchema((await getCurrentCookieDictionary()).dictionary)
    .safeParse(values);

  if (!result.success) {
    return {
      success: false,
      error: z.treeifyError(result.error).errors[0],
      fieldErrors: result.error.flatten().fieldErrors,
    };
  }

  await createCheckoutSession(result.data);

  const safeUrl =
    typeof searchUrl === "string" &&
      searchUrl.startsWith("/") &&
      !searchUrl.startsWith("//")
      ? searchUrl
      : "/checkout/payment";

  redirect(safeUrl);

}

export const submitCheckoutDetailsAction = withObservability(
  { module: "submit-checkout-details", operation: "submitCheckoutDetailsAction", layer: "action" },
  submitCheckoutDetailsActionImpl,
);

