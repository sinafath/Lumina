"use server";

import { revalidatePath } from "next/cache";
import { deleteUserSession } from "@/database/lib/sessions/user-session";

async function logoutUserAction() {
  await deleteUserSession();
  revalidatePath("/", "layout");
}

export default logoutUserAction;
