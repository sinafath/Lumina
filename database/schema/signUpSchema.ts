import { getDictionary } from "@/ui/lib/i18n/dictionary";
import { Locale } from "@/ui/lib/i18n/locales";
import { z } from "zod";

async function signUpSchema(locale: Locale) {
  const {
    auth: {
      error: {
        emailRequired,
        passwordRequired,
        invalidEmail,
        nameRequired,
        passwordMin,
        passwordsDoNotMatch }
    }
  } = await getDictionary(locale)

  return z
    .object({
      firstName: z.string({ error: nameRequired }).trim().min(1, nameRequired).max(100, nameRequired),
      lastName: z.string({ error: nameRequired }).trim().min(1, nameRequired).max(100, nameRequired),
      email: z
        .string({ error: emailRequired })
        .trim()
        .min(1, emailRequired)
        .max(254, invalidEmail)
        .email({ message: invalidEmail }),
      password: z
        .string({ error: passwordRequired })
        .min(8, passwordMin)
        .max(1000, passwordMin)
        .regex(/[0-9]/, passwordMin),
      confirmPassword: z.string({ error: passwordRequired }).min(1, passwordRequired),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: passwordsDoNotMatch,
      path: ["confirmPassword"],
    });
}

export { signUpSchema };
