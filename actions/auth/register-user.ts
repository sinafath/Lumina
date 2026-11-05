"use server";

import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { hashPassword } from "@/database/lib/password";
import { type Dictionary } from "@/ui/lib/i18n/dictionaries";
import { z } from "zod";

type AuthErrorDict = Dictionary["auth"]["error"];

const createRegisterSchema = ({
  emailRequired,
  invalidEmail,
  passwordRequired,
  passwordMin,
  passwordUppercase,
  passwordLowercase,
  passwordNumber,
  passwordSpecial,
}: AuthErrorDict) =>
  z.object({
    email: z
      .string({ error: emailRequired })
      .min(1, emailRequired)
      .email(invalidEmail),
    password: z
      .string({ error: passwordRequired })
      .min(8, passwordMin)
      .regex(/[A-Z]/, passwordUppercase)
      .regex(/[a-z]/, passwordLowercase)
      .regex(/[0-9]/, passwordNumber)
      .regex(/[^A-Za-z0-9]/, passwordSpecial),
  });
export async function registerUserAction(formData: FormData) {
  const { dictionary: { auth: { error, success } } } = await getCurrentActionDictionary();
  const registerSchema = createRegisterSchema(error);
  const rawData = {
    email: formData.get("email"),
    password: formData.get("password"),
  };
  const result = registerSchema.safeParse(rawData);

  if (!result.success) {
    const errorMessage =
      result.error.issues[0]?.message || error.invalidInput;
    return { error: errorMessage };
  }

  const { email, password } = result.data;
  const passwordHash = await hashPassword(password);

  // await db.user.create({
  //   data: {
  //     email,
  //     passwordHash,
  //   },
  // });

  return { success: true, message: success.register };
}

export default registerUserAction;
