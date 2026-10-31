"use server";

import { hashPassword } from "@/database/lib/password";

export async function registerUserAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!password || password.length < 8) {
    throw new Error("Password must be at least 8 characters long");
  }

  const passwordHash = await hashPassword(password);

  // 2. Save email & hash in your database (NEVER save plain password)
  // await db.user.create({
  //   data: {
  //     email,
  //     passwordHash,
  //   },
  // });
}
