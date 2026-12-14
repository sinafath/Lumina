import "server-only";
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

  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
    const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  } as const

async function createSession(payload: SessionPayload) {
  const sessionToken = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(encodedKey);

  const cookieStore = await cookies();
  cookieStore.set("session", sessionToken, cookieOptions);
}

async function createCheckoutSession(payload: CheckoutSessionPayload) {
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const sessionToken = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(encodedKey);

  const cookieStore = await cookies();
  cookieStore.set("checkout_session", sessionToken, cookieOptions);
}

const emptySession: SessionPayload = {
  userId: "",
  email: "",
};

const emptyCheckoutSession: CheckoutSessionPayload = {
  firstName: "",
  lastName: "",
  phoneNumber: "",
  specialRequests: "",
};

async function verifySession(): Promise<SessionPayload> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value;

  if (!sessionCookie) return emptySession;

  try {
    const { payload } = await jwtVerify(sessionCookie, encodedKey, {
      algorithms: ["HS256"],
    });
    return payload as unknown as SessionPayload;
  } catch {
    return emptySession;
  }
}

async function verifyCheckoutSession(): Promise<CheckoutSessionPayload> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("checkout_session")?.value;

  if (!sessionCookie) return emptyCheckoutSession;

  try {
    const { payload } = await jwtVerify(sessionCookie, encodedKey, {
      algorithms: ["HS256"],
    });
    return payload as unknown as CheckoutSessionPayload;
  } catch {
    return emptyCheckoutSession;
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
