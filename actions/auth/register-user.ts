"use server";
import { registerUser } from "@/database/services";
import type { ActionResult } from "@/ui/components/Form/FormAction";
import getCurrentLocale from "@/database/lib/action-dictionaries";

async function registerUserAction(values: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}): Promise<ActionResult> {
  return registerUser(values, await getCurrentLocale());
}

export default registerUserAction;