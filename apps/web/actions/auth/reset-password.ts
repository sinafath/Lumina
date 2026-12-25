"use server";

import { withObservability } from "@/database/lib/observability/with-observability";

import { hashPassword } from "@/database/lib/password";
import { sendPasswordResetEmail } from "@/database/lib/email";
import {
  createPasswordResetToken,
  verifyPasswordResetToken,
} from "@/database/lib/sessions/password-reset-token";
import { getCurrentCookieDictionary } from "@/shared/cookie-dictionary";
import { checkIpRateLimit, checkRateLimit } from "@/database/lib/rate-limit/rate-limit";
import { RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit/policies";
import { type Dictionary } from "@/shared/i18n/dictionaries";
import { redirect } from "next/navigation";
import { z } from "zod";

const createRequestResetSchema = (invalidEmailMessage: string) =>
  z.object({
    email: z.string().email({ message: invalidEmailMessage }),
  });

export async function requestPasswordResetActionImpl(formData: FormData) {
  const {
    dictionary: {
      auth: {
        error: { emailRequired, sendResetEmailFailed, invalidEmail },
        success: { resetEmailSent },
      },
      common: { tooManyAttempts },
    },
  } = await getCurrentCookieDictionary();

  const ipRateLimit = await checkIpRateLimit(
    RATE_LIMIT_POLICIES.resetRequestIp,
  );
  if (!ipRateLimit.ok) {
    return { error: tooManyAttempts };
  }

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

  const resetRequestEmailPolicy = RATE_LIMIT_POLICIES.resetRequestEmail;
  const rateLimit = await checkRateLimit(
    `${resetRequestEmailPolicy.scope}:${email}`,
    resetRequestEmailPolicy.limit,
    resetRequestEmailPolicy.windowMs,
  );
  if (!rateLimit.ok) {
    return { error: tooManyAttempts };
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

export async function resetPasswordActionImpl(formData: FormData) {
  const {
    dictionary: {
      auth: {
        error: {
          invalidInput,
          invalidOrExpiredToken,
          missingResetToken,
          passwordMin,
          passwordsDoNotMatch,
          tooManyAttempts: authTooManyAttempts,
        },
      },
      common: { tooManyAttempts: commonTooManyAttempts },
    },
  } = await getCurrentCookieDictionary();

  const tooManyAttempts = authTooManyAttempts ?? commonTooManyAttempts;

  const ipRateLimit = await checkIpRateLimit(RATE_LIMIT_POLICIES.resetIp);
  if (!ipRateLimit.ok) {
    return { error: tooManyAttempts };
  }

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

  const resetTokenPolicy = RATE_LIMIT_POLICIES.resetToken;
  const rateLimit = await checkRateLimit(
    `${resetTokenPolicy.scope}:${token}`,
    resetTokenPolicy.limit,
    resetTokenPolicy.windowMs,
  );
  if (!rateLimit.ok) {
    return { error: tooManyAttempts };
  }

  const payload = await verifyPasswordResetToken(token);

  if (!payload || !payload.userId) {
    return { error: invalidOrExpiredToken };
  }

  const newPasswordHash = await hashPassword(newPassword);

  redirect("/login?reset=success");
}

export const requestPasswordResetAction = withObservability(
  { module: "reset-password", operation: "requestPasswordResetAction", layer: "action" },
  requestPasswordResetActionImpl,
);

export const resetPasswordAction = withObservability(
  { module: "reset-password", operation: "resetPasswordAction", layer: "action" },
  resetPasswordActionImpl,
);

export default resetPasswordAction;
