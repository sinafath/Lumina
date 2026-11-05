"use server";

import { hashPassword } from "@/database/lib/password";
import { sendPasswordResetEmail } from "@/database/lib/email";
import { createPasswordResetToken, verifyPasswordResetToken } from "@/database/lib/session";
import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { getDictionary, type Dictionary } from "@/ui/lib/i18n/dictionaries";
import { redirect } from "next/navigation";
import { z } from "zod";

const createRequestResetSchema = (dictionary: Dictionary) =>
  z.object({
    email: z.email({ message: dictionary["auth.error.invalidEmail"] }),
  });

export async function requestPasswordResetAction(formData: FormData) {
   const {dictionary} = await getCurrentActionDictionary();
  const requestResetSchema = createRequestResetSchema(dictionary);

  const rawData = {
    email: formData.get("email"),
  };

  const result = requestResetSchema.safeParse(rawData);

  if (!result.success) {
    const errorMessage =
      result.error.issues[0]?.message || dictionary["auth.error.emailRequired"];
    return { error: errorMessage };
  }

  const email = result.data.email.trim().toLowerCase();

  const fakeUser = {
    id: "usr_123456",
    email: email,
  };

  const resetToken = await createPasswordResetToken({
    userId: fakeUser.id,
    email: fakeUser.email,
  });

  const resetLink = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/reset-password?token=${resetToken}`;

  const emailResult = await sendPasswordResetEmail({
    to: fakeUser.email,
    resetLink,
  });

  if (!emailResult.success) {
    return { error: dictionary["auth.error.sendResetEmailFailed"] };
  }

  return {
    success: true,
    message: dictionary["auth.success.resetEmailSent"],
  };
}

// اسکیمای اعتبارسنجی برای تنظیم رمز عبور جدید
const createResetPasswordSchema = (dictionary: Dictionary) =>
  z
    .object({
      token: z.string().min(1, dictionary["auth.error.missingResetToken"]),
      password: z.string().min(8, dictionary["auth.error.passwordMin"]),
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: dictionary["auth.error.passwordsDoNotMatch"],
      path: ["confirmPassword"],
    });

export async function resetPasswordAction(formData: FormData) {
  const {dictionary} = await getCurrentActionDictionary();

  const resetPasswordSchema = createResetPasswordSchema(dictionary);

  const rawData = {
    token: formData.get("token"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  };

  const result = resetPasswordSchema.safeParse(rawData);

  if (!result.success) {
    const errorMessage =
      result.error.issues[0]?.message || dictionary["auth.error.invalidInput"];
    return { error: errorMessage };
  }

  const { token, password: newPassword } = result.data;

  const payload = await verifyPasswordResetToken(token);

  if (!payload || !payload.userId) {
    return { error: dictionary["auth.error.invalidOrExpiredToken"] };
  }

  // 2. هش کردن پسورد جدید با Argon2
  const newPasswordHash = await hashPassword(newPassword);

  // 3. آپدیت پسورد در دیتابیس
  // await db.user.update({
  //   where: { id: payload.userId },
  //   data: { passwordHash: newPasswordHash },
  // });
  // 4. هدایت به صفحه ورود
  redirect("/login?reset=success");
}

export default resetPasswordAction;
