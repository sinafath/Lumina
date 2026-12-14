"use server";

import { hashPassword } from "@/database/lib/password";
import { sendPasswordResetEmail } from "@/database/lib/email";
import {
  createPasswordResetToken,
  verifyPasswordResetToken,
} from "@/database/lib/sessions/password-reset-token";
import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { type Dictionary } from "@/ui/lib/i18n/dictionaries";
import { redirect } from "next/navigation";
import { z } from "zod";

const createRequestResetSchema = (invalidEmailMessage: string) =>
  z.object({
    email: z.string().email({ message: invalidEmailMessage }),
  });

export async function requestPasswordResetAction(formData: FormData) {
  const {
    dictionary: {
      auth: {
        error: { emailRequired, sendResetEmailFailed, invalidEmail },
        success: { resetEmailSent },
      },
    },
  } = await getCurrentActionDictionary();
  const requestResetSchema = createRequestResetSchema(invalidEmail);

  const rawData = {
    email: formData.get("email"),
  };

  const result = requestResetSchema.safeParse(rawData);

  if (!result.success) {
    const errorMessage = result.error.issues[0]?.message || emailRequired;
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

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const resetLink = `${baseUrl}/reset-password?token=${resetToken}`;

  const emailResult = await sendPasswordResetEmail({
    to: fakeUser.email,
    resetLink,
  });

  if (!emailResult.success) {
    return { error: sendResetEmailFailed };
  }

  return {
    success: true,
    message: resetEmailSent,
  };
}

// اسکیمای اعتبارسنجی برای تنظیم رمز عبور جدید
const createResetPasswordSchema = ({
  missingResetToken,
  passwordMin,
  passwordsDoNotMatch,
}: Dictionary["auth"]["error"]) =>
  z
    .object({
      token: z.string().min(1, missingResetToken),
      password: z.string().min(8, passwordMin),
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: passwordsDoNotMatch,
      path: ["confirmPassword"],
    });

export async function resetPasswordAction(formData: FormData) {
  const {
    dictionary: {
      auth: {
        error: {
          invalidInput,
          invalidOrExpiredToken,
          missingResetToken,
          passwordMin,
          passwordsDoNotMatch,
        },
      },
    },
  } = await getCurrentActionDictionary();

  // انتقال مقادیر تایپ‌شده خطاها به تابع سازنده اسکما
  const resetPasswordSchema = createResetPasswordSchema({
    missingResetToken,
    passwordMin,
    passwordsDoNotMatch,
  } as Dictionary["auth"]["error"]);

  const rawData = {
    token: formData.get("token"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  };

  const result = resetPasswordSchema.safeParse(rawData);

  if (!result.success) {
    const errorMessage = result.error.issues[0]?.message || invalidInput;
    return { error: errorMessage };
  }

  const { token, password: newPassword } = result.data;

  const payload = await verifyPasswordResetToken(token);

  if (!payload || !payload.userId) {
    return { error: invalidOrExpiredToken };
  }

  // ۲. هش کردن پسورد جدید با Argon2
  const newPasswordHash = await hashPassword(newPassword);

  // ۳. آپدیت پسورد در دیتابیس
  // await db.user.update({
  //   where: { id: payload.userId },
  //   data: { passwordHash: newPasswordHash },
  // });

  // ۴. هدایت به صفحه ورود
  redirect("/login?reset=success");
}

export default resetPasswordAction;
