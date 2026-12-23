"use server";

import { createHostApplication } from "@/database/repositories/host-applications";
import getCurrentLocale from "@/database/lib/action-dictionaries";
import { hostSchema } from "@/database/schema/hostSchema";
import type { ActionResult } from "@/ui/components/Form/FormAction";
import {  schemaError, unexpectedError } from "@/database/lib/error";

async function submitHostApplicationAction(values: {
  name: string;
  type: string;
  email: string;
  description: string;
}): Promise<ActionResult> {
  const locale = await getCurrentLocale();
  const result = (await hostSchema(locale)).safeParse(values);
  if (!result.success) {
    return schemaError(result.error, locale);
  }
  const { data: { description, email, name, type } } = result
  try {
    await createHostApplication({
      name,
      experienceType: type,
      email,
      description,
    });
  } catch (caughtError) {
    console.error("submitHostApplicationAction failed", caughtError);
    return unexpectedError(locale);
  }
  return { success: true };
}

export default submitHostApplicationAction;
