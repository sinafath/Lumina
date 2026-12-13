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
      .email({ message: invalidEmail }),
    password: z.string({error: passwordRequired}).min(1, passwordRequired),
  });
}

export { loginSchema };
