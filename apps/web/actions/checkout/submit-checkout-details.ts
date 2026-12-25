"use server";

import getCurrentLocale, { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { createCheckoutSession } from "@/database/lib/sessions/checkout-session";
import { checkoutDetailsSchema } from "@/database/lib/schema/checkoutDetailsSchema";
import type { ActionResult } from "@/ui/components/Form/FormAction";
import { redirect } from "next/navigation";
import z from "zod";



export async function submitCheckoutDetailsAction(
  searchUrl: string,
  values: {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    specialRequests: string;
  },
): Promise<ActionResult> {
  const result = checkoutDetailsSchema((await getCurrentActionDictionary()).dictionary)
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