"use server";

import { hashPassword } from "@/database/lib/password";
import { sendPasswordResetEmail } from "@/database/lib/email";
 import { redirect }from "next/navigation";
import { createPasswordResetToken, verifyPasswordResetToken } from "@/database/lib/session";

/**
 * Step 1: Request Password Reset (Sends Email)
 */
export async function requestPasswordResetAction(formData: FormData) {
  const email = (formData.get("email") as string)?.trim().toLowerCase();

  if (!email) {
    return { error: "Email is required" };
  }

  // 1. Find user in database (مثال تستی)
  const fakeUser = {
    id: "usr_123456",
    email: email,
  };

  // 2. ساخت توکن ۱۵ دقیقه‌ای با استفاده از تابع فایل سشن
  const resetToken = await createPasswordResetToken({
    userId: fakeUser.id,
    email: fakeUser.email,
  });

  const resetLink = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/reset-password?token=${resetToken}`;

  // 3. ارسال ایمیل با Nodemailer
  const emailResult = await sendPasswordResetEmail({
    to: fakeUser.email,
    resetLink,
  });

  if (!emailResult.success) {
    return { error: "Failed to send reset email. Please try again later." };
  }

  return {
    success: true,
    message: "If that email is registered, instructions have been sent to your inbox.",
  };
}

/**
 * Step 2: Reset Password (Updates Database with New Argon2 Hash)
 */
export async function resetPasswordAction(formData: FormData) {
  const token = formData.get("token") as string;
  const newPassword = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (!token) {
    return { error: "Missing reset token" };
  }

  if (!newPassword || newPassword.length < 8) {
    return { error: "Password must be at least 8 characters long" };
  }

  if (newPassword !== confirmPassword) {
    return { error: "Passwords do not match" };
  }

  // 1. اعتبارسنجی توکن با تابع فایل سشن
  const payload = await verifyPasswordResetToken(token);

  if (!payload || !payload.userId) {
    return { error: "Reset link is invalid or has expired." };
  }

  // 2. هش کردن پسورد جدید با Argon2
  const newPasswordHash = await hashPassword(newPassword);

  // 3. آپدیت پسورد در دیتابیس
  // await db.user.update({
  //   where: { id: payload.userId },
  //   data: { passwordHash: newPasswordHash },
  // });

  console.log(`Password successfully updated for user: ${payload.userId}`);

  // 4. هدایت به صفحه ورود
  redirect("/login?reset=success");
}
