// lib/auth/session.ts
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secretKey = process.env.SESSION_SECRET!;
const encodedKey = new TextEncoder().encode(secretKey);


type SessionPayload = {
  userId: string;
  email: string;
  role?: string;
};

type ResetTokenPayload = {
  userId: string;
  email: string;
};

/**
 * Creates a signed JWT session and stores it in an HTTP-only cookie.
 */
async function createSession(payload: SessionPayload) {
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

  const sessionToken = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(encodedKey);

  const cookieStore = await cookies();
  cookieStore.set("session", sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

/**
 * Verifies the session cookie and returns the payload if valid.
 */
async function verifySession() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value;

  if (!sessionCookie) return null;

  try {
    const { payload } = await jwtVerify(sessionCookie, encodedKey, {
      algorithms: ["HS256"],
    });
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}

/**
 * Deletes the session cookie (Log out).
 */
async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}

/**
 * ----------------------------------------------------
 * Password Reset Token Functions (Using jose)
 * ----------------------------------------------------
 */

/**
 * Creates a short-lived signed JWT for password reset (e.g., 15 minutes)
 */
async function createPasswordResetToken(payload: ResetTokenPayload): Promise<string> {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(encodedKey);
}

/**
 * Verifies the password reset token and returns the payload if valid.
 */
async function verifyPasswordResetToken(token: string): Promise<ResetTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, encodedKey, {
      algorithms: ["HS256"],
    });
    return payload as unknown as ResetTokenPayload;
  } catch {
    return null;
  }
}

export type { SessionPayload, ResetTokenPayload };
export { 
  verifySession, 
  deleteSession, 
  createSession, 
  createPasswordResetToken, 
  verifyPasswordResetToken 
};
