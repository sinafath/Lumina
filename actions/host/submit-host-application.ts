"use server";

import { createHostApplication } from "@/database/repositories/host-applications";
import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { hostSchema } from "@/ui/features/Forms/schema/hostSchema";
import type { ActionResult } from "@/ui/components/Form/FormAction";

async function submitHostApplicationAction(values: {
  name: string;
  type: string;
  email: string;
  description: string;
}): Promise<ActionResult> {
  const {
    dictionary: {
      host: {
        error: { requiredField, invalidEmail },
      },
    },
  } = await getCurrentActionDictionary();

  const result = hostSchema({ requiredField, invalidEmail }).safeParse(values);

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

  try {
    await createHostApplication({
      name: result.data.name,
      experienceType: result.data.type,
      email: result.data.email.toLowerCase(),
      description: result.data.description,
    });
  } catch (caughtError) {
    console.error("submitHostApplicationAction failed", caughtError);
    return { success: false, error: requiredField };
  }

  return { success: true };
}

export default submitHostApplicationAction;
