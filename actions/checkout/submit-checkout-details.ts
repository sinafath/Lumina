"use server";

import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { submitCheckoutDetails } from "@/database/services";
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
      common: { tooManyAttempts },
    },
  } = await getCurrentActionDictionary();

  const result = await submitCheckoutDetails(values, requiredField, tooManyAttempts);
  if (!result.success) {
    return result;
  }

  const safeUrl =
    typeof searchUrl === "string" &&
    searchUrl.startsWith("/") &&
    !searchUrl.startsWith("//")
      ? searchUrl
      : "/checkout/payment";
  redirect(safeUrl);
}