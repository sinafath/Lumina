"use server";

import { verifyPassword } from "@/database/lib/password";
import { createSession } from "@/database/lib/session";
import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import {type Dictionary } from "@/ui/lib/i18n/dictionaries";
import { redirect } from "next/navigation";
import { z } from "zod";

const createLoginSchema = (dictionary: Dictionary) =>
  z.object({
    email: z.email({ message: dictionary["auth.error.invalidEmail"] }),
    password: z.string().min(1, dictionary["auth.error.passwordRequired"]),
  });

export async function loginUserAction(formData: FormData) {
  const {dictionary} = await getCurrentActionDictionary();

  const loginSchema = createLoginSchema(dictionary);

  // 2. Extract and validate raw data with Zod
  const rawData = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const result = loginSchema.safeParse(rawData);

  if (!result.success) {
    const errorMessage =
      result.error.issues[0]?.message || dictionary["auth.error.invalidInput"];
    return { error: errorMessage };
  }

  const { email, password } = result.data;

  // 3. Find user by email in your database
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
    return { error: dictionary["auth.error.invalidCredentials"] };
  }

  await createSession({
    userId: fakeUser.id,
    email: fakeUser.email,
    role: fakeUser.role,
  });

  redirect("/profile");
}

export default loginUserAction;
