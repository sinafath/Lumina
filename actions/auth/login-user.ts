"use server";

import { verifyPassword } from "@/database/lib/password";

// import { db } from "@/database";

export async function loginUserAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // 1. Find user by email in your database
  // const user = await db.user.findUnique({ where: { email } });
  // if (!user || !user.passwordHash) {
  //   return { error: "Invalid credentials" };
  // }

  // Simulating user fetched from database:
  const fakeDbHash = "$argon2id$v=19$m=19456,t=2,p=1$someSaltString$someHashedData";

  // 2. Compare the plaintext password with the stored hash
  const isValid = await verifyPassword(fakeDbHash, password);

  if (!isValid) {
    return { error: "Invalid credentials" };
  }

  // 3. Password matched! Proceed to create session cookie using jose...
  return { success: true };
}
