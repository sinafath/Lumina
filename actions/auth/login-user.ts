"use server";

import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { loginUser } from "@/database/services";
import type { ActionResult } from "@/ui/components/Form/FormAction";

async function loginUserAction(values: {
  email: string;
  password: string;
}): Promise<ActionResult> {
  const {
    dictionary: { auth: { error } },
  } = await getCurrentActionDictionary();

  return loginUser(values, error);
}

export default loginUserAction;