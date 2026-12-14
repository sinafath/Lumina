import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { z } from "zod";

const secretKey = process.env.SESSION_SECRET!;
const encodedKey = new TextEncoder().encode(secretKey);

const sessionPayloadSchema = z.object({
  userId: z.string(),
  email: z.string(),
  role: z.string().optional(),
});

const resetTokenPayloadSchema = z.object({
  userId: z.string(),
  email: z.string(),
});

const checkoutSessionPayloadSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  phoneNumber: z.string(),
  specialRequests: z.string(),
});

type SessionPayload = z.infer<typeof sessionPayloadSchema>;
type ResetTokenPayload = z.infer<typeof resetTokenPayloadSchema>;
type CheckoutSessionPayload = z.infer<typeof checkoutSessionPayloadSchema>;

function getCookieOptions(): {
  httpOnly: true;
  secure: boolean;
  sameSite: "lax";
  path: "/";
  expires: Date;
} {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
  };
}

async function createSession(payload: SessionPayload) {
  const sessionToken = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(encodedKey);

  const cookieStore = await cookies();
  cookieStore.set("session", sessionToken, getCookieOptions());
}

async function createCheckoutSession(payload: CheckoutSessionPayload) {
  const sessionToken = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(encodedKey);

  const cookieStore = await cookies();
  cookieStore.set("checkout_session", sessionToken, getCookieOptions());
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
    const result = sessionPayloadSchema.safeParse(payload);
    return result.success ? result.data : emptySession;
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
    const result = checkoutSessionPayloadSchema.safeParse(payload);
    return result.success ? result.data : emptyCheckoutSession;
  } catch {
    return emptyCheckoutSession;
  }
}

async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}

async function createPasswordResetToken(
  payload: ResetTokenPayload,
): Promise<string> {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(encodedKey);
}

async function verifyPasswordResetToken(
  token: string,
): Promise<ResetTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, encodedKey, {
      algorithms: ["HS256"],
    });
    const result = resetTokenPayloadSchema.safeParse(payload);
    return result.success ? result.data : null;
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
  verifyPasswordResetToken,
};
