import { z } from "zod";

function loginSchema({
  emailRequired,
  invalidEmail,
  passwordRequired,
}: {
  emailRequired: string;
  invalidEmail: string;
  passwordRequired: string;
}) {
  return z.object({
    email: z
      .string({error: emailRequired})
      .trim()
      .min(1, emailRequired)
      .max(254, invalidEmail)
      .email({ message: invalidEmail }),
    password: z.string({error: passwordRequired}).min(1, passwordRequired).max(1000, passwordRequired),
  });
}

export { loginSchema };
