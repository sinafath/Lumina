import { getDictionary, Locale } from "@/ui/lib/i18n/dictionary";
import { z } from "zod";

async function loginSchema(locale: Locale) {
  const {
    auth: {
      error: { emailRequired, passwordRequired, invalidEmail },
    },
  } = await getDictionary(locale);

  return z.object({
    email: z
      .string({ error: emailRequired })
      .trim()
      .toLowerCase()
      .min(1, emailRequired)
      .max(254, invalidEmail)
      .email({ message: invalidEmail }),

    password: z
      .string({ error: passwordRequired })
      .min(1, passwordRequired)
      .max(100, passwordRequired),
  });
}

export { loginSchema };