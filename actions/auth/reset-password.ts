"use server";

import { hashPassword } from "@/database/lib/password";
import { sendPasswordResetEmail } from "@/database/lib/email";
import {
  createPasswordResetToken,
  verifyPasswordResetToken,
} from "@/database/lib/sessions/password-reset-token";
import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { checkIpRateLimit, checkRateLimit } from "@/database/lib/rate-limit/rate-limit";
import { type Dictionary } from "@/ui/lib/i18n/dictionaries";
import { redirect } from "next/navigation";
import { z } from "zod";

const createRequestResetSchema = (invalidEmailMessage: string) =>
  z.object({
    email: z.string().email({ message: invalidEmailMessage }),
  });

export async function requestPasswordResetAction(formData: FormData) {
  const ipRateLimit = await checkIpRateLimit(
    "reset-request",
    10,
    60 * 60 * 1000,
  );
  if (!ipRateLimit.ok) {
    return { error: "Too many attempts. Please try again later." };
  }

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

  const rateLimit = await checkRateLimit(`reset-request:${email}`, 3, 60 * 60 * 1000);
  if (!rateLimit.ok) {
    return { error: "Too many attempts. Please try again later." };
  }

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
  const ipRateLimit = await checkIpRateLimit("reset", 20, 15 * 60 * 1000);
  if (!ipRateLimit.ok) {
    return { error: "Too many attempts. Please try again later." };
  }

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

  const rateLimit = await checkRateLimit(`reset:${token}`, 5, 15 * 60 * 1000);
  if (!rateLimit.ok) {
    return { error: "Too many attempts. Please try again later." };
  }

  const payload = await verifyPasswordResetToken(token);

  if (!payload || !payload.userId) {
    return { error: invalidOrExpiredToken };
  }

  const newPasswordHash = await hashPassword(newPassword);

  redirect("/login?reset=success");
}

export default resetPasswordAction;
