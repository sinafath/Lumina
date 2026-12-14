import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { z } from "zod";

const encodedKey = new TextEncoder().encode(process.env.SESSION_SECRET!);

const sessionPayloadSchema = z.object({
  userId: z.string(),
  email: z.string(),
  role: z.string().optional(),
});

type SessionPayload = z.infer<typeof sessionPayloadSchema>;

const emptySession: SessionPayload = {
  userId: "",
  email: "",
};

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

async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}

export type { SessionPayload };
export { createSession, verifySession, deleteSession };
