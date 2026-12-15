import "server-only";

import { createCheckoutSession } from "@/database/lib/sessions/checkout-session";
import { checkoutDetailsSchema } from "@/ui/features/Forms/schema/checkoutDetailsSchema";
import type { ActionResult } from "@/ui/components/Form/FormAction";

export async function submitCheckoutDetails(
  values: {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    specialRequests: string;
  },
  requiredField: string,
): Promise<ActionResult> {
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
  return { success: true };
}