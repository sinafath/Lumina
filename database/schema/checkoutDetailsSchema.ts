import { z } from "zod";

function checkoutDetailsSchema(requiredField: string) {
  return z.object({
    firstName: z.string().trim().min(1, requiredField).max(100, requiredField),
    lastName: z.string().trim().min(1, requiredField).max(100, requiredField),
    phoneNumber: z
      .string()
      .trim()
      .max(30, requiredField)
      .refine((v) => v === "" || /^[0-9+\-\s()]+$/.test(v), requiredField)
      .default(""),
    specialRequests: z.string().trim().max(1000, requiredField).default(""),
  });
}

export { checkoutDetailsSchema };
