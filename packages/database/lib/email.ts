import "server-only";
// lib/auth/email.ts
import nodemailer from "nodemailer";
import { z } from "zod";

const emailSchema = z.string().email();

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp-relay.brevo.com",
  port: Number(process.env.SMTP_PORT) || 587,
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

interface SendPasswordResetParams {
  to: string;
  resetLink: string;
}

export async function sendPasswordResetEmail({ to, resetLink }: SendPasswordResetParams) {
  if (!emailSchema.safeParse(to).success) {
    return { success: false, error: new Error("Invalid email address") };
  }

  const safeLink = escapeHtml(resetLink);

  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || "no-reply@yourdomain.com",
      to,
      subject: "Reset your password",
      html: `
        <div style="font-family: sans-serif; max-width: 500px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
          <h2 style="color: #333;">Password Reset Request</h2>
          <p>We received a request to reset your password. Click the button below to proceed:</p>
          <p style="margin: 24px 0;">
            <a href="${safeLink}" 
               style="background-color: #000; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              Reset Password
            </a>
          </p>
          <p style="color: #666; font-size: 14px;">This link is valid for 15 minutes.</p>
          <p style="color: #999; font-size: 12px;">If you didn't request this, please ignore this email.</p>
        </div>
      `,
    });

    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Nodemailer error:", error);
    return { success: false, error };
  }
}
