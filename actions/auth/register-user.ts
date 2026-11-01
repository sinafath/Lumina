"use server";

import { hashPassword } from "@/database/lib/password";
import { z } from "zod";

// 1. Define schema with strong password validation
const registerSchema = z.object({
  email: z.email("Invalid email format"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter (A-Z)")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter (a-z)")
    .regex(/[0-9]/, "Password must contain at least one number (0-9)")
    .regex(
      /[^A-Za-z0-9]/,
      "Password must contain at least one special character (e.g. @$!%*?&#)"
    ),
});

export async function registerUserAction(formData: FormData) {
  const rawData = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const result = registerSchema.safeParse(rawData);

  if (!result.success) {
    const errorMessage = result.error.message || "Invalid input data";
    return { error: errorMessage };
  }

  const { email, password } = result.data;

  const passwordHash = await hashPassword(password);

  // await db.user.create({
  //   data: {
  //     email,
  //     passwordHash,
  //   },
  // });

  return { success: true, message: "Registration successful" };
}
