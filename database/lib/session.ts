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

type CheckoutSessionPayload = {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  specialRequests: string;
};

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

async function createCheckoutSession(payload: CheckoutSessionPayload) {
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const sessionToken = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(encodedKey);

  const cookieStore = await cookies();
  cookieStore.set("checkout_session", sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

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

async function verifyCheckoutSession(): Promise<CheckoutSessionPayload | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("checkout_session")?.value;

  if (!sessionCookie) return null;

  try {
    const { payload } = await jwtVerify(sessionCookie, encodedKey, {
      algorithms: ["HS256"],
    });
    return payload as unknown as CheckoutSessionPayload;
  } catch {
    return null;
  }
}

async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}

async function createPasswordResetToken(payload: ResetTokenPayload): Promise<string> {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(encodedKey);
}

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

export type { SessionPayload, ResetTokenPayload, CheckoutSessionPayload };
export { 
  verifySession, 
  verifyCheckoutSession,
  deleteSession, 
  createSession,
  createCheckoutSession,
  createPasswordResetToken, 
  verifyPasswordResetToken 
};
