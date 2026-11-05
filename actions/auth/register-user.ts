"use server";

import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { hashPassword } from "@/database/lib/password";
import { getDictionary, type Dictionary } from "@/ui/lib/i18n/dictionaries";
import { z } from "zod";

const createRegisterSchema = (dictionary: Dictionary) =>
  z.object({
    email: z.email(dictionary["auth.error.invalidEmail"]),
    password: z
      .string()
      .min(8, dictionary["auth.error.passwordMin"])
      .regex(/[A-Z]/, dictionary["auth.error.passwordUppercase"])
      .regex(/[a-z]/, dictionary["auth.error.passwordLowercase"])
      .regex(/[0-9]/, dictionary["auth.error.passwordNumber"])
      .regex(
        /[^A-Za-z0-9]/,
        dictionary["auth.error.passwordSpecial"]
      ),
  });

export async function registerUserAction(formData: FormData) {
  const {dictionary} = await getCurrentActionDictionary();
  const registerSchema = createRegisterSchema(dictionary);

  const rawData = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const result = registerSchema.safeParse(rawData);

  if (!result.success) {
    const errorMessage =
      result.error.issues[0]?.message || dictionary["auth.error.invalidInput"];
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

  return { success: true, message: dictionary["auth.success.register"] };
}

export default registerUserAction;
