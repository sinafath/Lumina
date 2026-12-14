"use server";

import { revalidatePath } from "next/cache";
import { deleteSession } from "@/database/lib/sessions/session";

async function logoutUserAction() {
  await deleteSession();
  revalidatePath("/", "layout");
}

export default logoutUserAction;
