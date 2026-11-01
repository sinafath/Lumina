"use server";

import { verifyPassword } from "@/database/lib/password";
import { createSession } from "@/database/lib/session";
import { redirect } from "next/navigation";


export async function loginUserAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Email and password are required" };
  }

  // 1. Find user by email in your database
  // const user = await db.user.findUnique({ where: { email } });
  // if (!user || !user.passwordHash) {
  //   return { error: "Invalid credentials" };
  // }

  // Simulating user fetched from database:
  const fakeUser = {
    id: "usr_123456",
    email: email,
    role: "user",
    passwordHash: "$argon2id$v=19$m=19456,t=2,p=1$someSaltString$someHashedData",
  };

  const isValid = await verifyPassword(fakeUser.passwordHash, password);

  if (!isValid) {
    return { error: "Invalid credentials" };
  }

  await createSession({
    userId: fakeUser.id,
    email: fakeUser.email,
    role: fakeUser.role,
  });

  redirect("/profile");
}
