"use server";

import getCurrentLocale, { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { submitCheckoutDetails } from "@/database/services/checkout/get-checkout-details";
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
  const locale = await getCurrentLocale()
  const result = await submitCheckoutDetails(values,locale);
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