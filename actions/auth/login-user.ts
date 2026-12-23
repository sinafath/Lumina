"use server";

import getCurrentLocale from "@/database/lib/action-dictionaries";
import { loginUser } from "@/database/services";
import type { ActionResult } from "@/ui/components/Form/FormAction";

async function loginUserAction(values: {
  email: string;
  password: string;
}): Promise<ActionResult> {
  return loginUser(values, await getCurrentLocale());
}

export default loginUserAction;