"use server";

import { verifyPassword } from "@/database/lib/password";
import { createSession } from "@/database/lib/session";
import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { type Dictionary } from "@/ui/lib/i18n/dictionaries";
import { redirect } from "next/navigation";
import { z } from "zod";

const createLoginSchema = ({
  emailRequired, invalidEmail, passwordRequired
}: Dictionary["auth"]["error"]) =>
  z.object({
    email: z
      .string()
      .min(1, emailRequired)
      .email({ message: invalidEmail }),
    password: z.string().min(1, passwordRequired),
  });

export async function loginUserAction(formData: FormData) {
  const { dictionary: { auth: { error } } } = await getCurrentActionDictionary();

  const loginSchema = createLoginSchema(error);

  const rawData = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const result = loginSchema.safeParse(rawData);

  if (!result.success) {
    const errorMessage =
      result.error.issues[0]?.message || error.invalidInput;
    return { error: errorMessage };
  }

  const { email, password } = result.data;

  const fakeUser = {
    id: "usr_123456",
    email: email,
    role: "user",
    passwordHash: "$argon2id$v=19$m=19456,t=2,p=1$someSaltString$someHashedData",
  };

  const isValid = await verifyPassword(fakeUser.passwordHash, password);

  if (!isValid) {
    return { error: error.invalidCredentials };
  }

  await createSession({
    userId: fakeUser.id,
    email: fakeUser.email,
    role: fakeUser.role,
  });

  redirect("/profile");
}
