import { getDictionary, Locale } from "@/ui/lib/i18n/dictionary";
import { z } from "zod";

async function hostSchema(locale:Locale) {
    const { host: { error: {
      requiredField,invalidEmail
    } } } = await getDictionary(locale)
  return z.object({
    name: z.string({ error: requiredField }).trim().min(1, requiredField).max(100, requiredField),
    type: z.string({ error: requiredField }).trim().min(1, requiredField).max(100, requiredField),
    email: z
      .string({ error: requiredField })
      .trim()
      .min(1, requiredField)
      .max(254, invalidEmail)
      .email({ message: invalidEmail }).toLowerCase(),
    description: z.string({ error: requiredField }).trim().min(1, requiredField).max(1000, requiredField),
  });
}

export { hostSchema };
export default hostSchema;
