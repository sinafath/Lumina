"use server";

import {  getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { registerUser } from "@/database/services";
import type { ActionResult } from "@/ui/components/Form/FormAction";

async function registerUserAction(values: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}): Promise<ActionResult> {
  const {
    dictionary: { auth: { error } },
  } = await getCurrentActionDictionary();

  return registerUser(values, error);
}

export default registerUserAction;