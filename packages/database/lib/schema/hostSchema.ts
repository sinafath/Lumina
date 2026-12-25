import type { Dictionary } from "@/shared/i18n/dictionary";
import z from "zod";

function hostSchema(dictionary: Dictionary) {
  const {
    host: {
      error: { requiredField, invalidEmail },
    },
  } = dictionary;

  return z.object({
    name: z
      .string({ error: requiredField })
      .trim()
      .min(1, requiredField)
      .max(100, invalidEmail),

    type: z
      .string({ error: requiredField })
      .trim()
      .min(1, requiredField)
      .max(100, invalidEmail),

    email: z
      .string({ error: requiredField })
      .trim()
      .min(1, requiredField)
      .max(254, invalidEmail)
      .email({ message: invalidEmail })
      .toLowerCase(),

    description: z
      .string({ error: requiredField })
      .trim()
      .min(1, requiredField)
      .max(1000),
  });
}

export { hostSchema };
export default hostSchema;