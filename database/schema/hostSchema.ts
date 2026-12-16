import { z } from "zod";

function hostSchema({
  requiredField,
  invalidEmail,
}: {
  requiredField: string;
  invalidEmail: string;
}) {
  return z.object({
    name: z.string({ error: requiredField }).trim().min(1, requiredField).max(100, requiredField),
    type: z.string({ error: requiredField }).trim().min(1, requiredField).max(100, requiredField),
    email: z
      .string({ error: requiredField })
      .trim()
      .min(1, requiredField)
      .max(254, invalidEmail)
      .email({ message: invalidEmail }),
    description: z.string({ error: requiredField }).trim().min(1, requiredField).max(1000, requiredField),
  });
}

export { hostSchema };
export default hostSchema;
