import { z } from "zod";

function hostSchema({
  requiredField,
  invalidEmail,
}: {
  requiredField: string;
  invalidEmail: string;
}) {
  return z.object({
    name: z.string({ error: requiredField }).trim().min(1, requiredField),
    type: z.string({ error: requiredField }).trim().min(1, requiredField),
    email: z
      .string({ error: requiredField })
      .trim()
      .min(1, requiredField)
      .email({ message: invalidEmail }),
    description: z.string({ error: requiredField }).trim().min(1, requiredField),
  });
}

export { hostSchema };
export default hostSchema;
