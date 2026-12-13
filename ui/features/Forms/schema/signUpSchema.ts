import { z } from "zod";

function signUpSchema({
  nameRequired,
  emailRequired,
  invalidEmail,
  passwordRequired,
  passwordMin,
  passwordsDoNotMatch,
}: {
  nameRequired: string;
  emailRequired: string;
  invalidEmail: string;
  passwordRequired: string;
  passwordMin: string;
  passwordsDoNotMatch: string;
}) {
  return z
    .object({
      firstName: z.string({ error: nameRequired }).trim().min(1, nameRequired),
      lastName: z.string({ error: nameRequired }).trim().min(1, nameRequired),
      email: z
        .string({ error: emailRequired })
        .trim()
        .min(1, emailRequired)
        .email({ message: invalidEmail }),
      password: z
        .string({ error: passwordRequired })
        .min(8, passwordMin),
      confirmPassword: z.string({ error: passwordRequired }).min(1, passwordRequired),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: passwordsDoNotMatch,
      path: ["confirmPassword"],
    });
}

export { signUpSchema };
