"use server";

import { createCheckoutSession } from "@/database/lib/sessions/checkout-session";
import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { checkoutDetailsSchema } from "@/ui/features/Forms/schema/checkoutDetailsSchema";
import type { ActionResult } from "@/ui/components/Form/FormAction";
import { redirect } from "next/navigation";

export async function submitCheckoutDetailsAction(
  searchUrl: string,
  values: {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    specialRequests: string;
  },
): Promise<ActionResult> {
  const {
    dictionary: {
      checkout: { requiredField },
    },
  } = await getCurrentActionDictionary();
  const result = checkoutDetailsSchema(requiredField).safeParse(values);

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
      error: result.error.issues[0]?.message ?? requiredField,
      fieldErrors,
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
