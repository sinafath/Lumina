"use server";

import { createHostApplication } from "@/database/repositories/host-applications";
import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { hostSchema } from "@/database/lib/schema/hostSchema";
import type { ActionResult } from "@/ui/components/Form/FormAction";
import {  schemaErrorAction, unexpectedErrorAction } from "@/database/lib/error";

async function submitHostApplicationAction(values: {
  name: string;
  type: string;
  email: string;
  description: string;
}): Promise<ActionResult> {
  const { dictionary,locale } = await getCurrentActionDictionary();
  const result = (await hostSchema(dictionary)).safeParse(values);
  if (!result.success) {
    return schemaErrorAction(result.error, locale);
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
    return unexpectedErrorAction(locale);
  }
  return { success: true };
}

export default submitHostApplicationAction;
