import z from "zod";
import type { Dictionary } from "@/ui/lib/i18n/dictionary";

function checkoutDetailsSchema(dictionary: Dictionary) {
  const {
    host: {
      error: { requiredField },
    },
  } = dictionary;

  return z.object({
    firstName: z.string().trim().min(1, requiredField).max(100),
    lastName: z.string().trim().min(1, requiredField).max(100),
    phoneNumber: z
      .string()
      .trim()
      .refine((v) => v === "" || /^[0-9+\-\s()]+$/.test(v), requiredField)
      .max(30)
      .default(""),
    specialRequests: z.string().trim().max(1000, requiredField).default(""),
  });
}

export { checkoutDetailsSchema };