import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { z } from "zod";
import {
  encodedKey,
  getCookieOptions,
  SESSION_MAX_AGE_SECONDS,
} from "./shared";

const userSessionPayloadSchema = z.object({
  userId: z.string(),
  email: z.string(),
  role: z.string().optional(),
});

type UserSessionPayload = z.infer<typeof userSessionPayloadSchema>;

const emptyUserSession: UserSessionPayload = {
  userId: "",
  email: "",
};

async function createUserSession(payload: UserSessionPayload) {
  const sessionToken = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(encodedKey);

  const cookieStore = await cookies();
  cookieStore.set("session", sessionToken, getCookieOptions());
}

async function verifyUserSession(): Promise<UserSessionPayload> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value;

  if (!sessionCookie) return emptyUserSession;

  try {
    const { payload } = await jwtVerify(sessionCookie, encodedKey, {
      algorithms: ["HS256"],
    });
    const { data, success } = userSessionPayloadSchema.safeParse(payload);
    return success ? data : emptyUserSession;
  } catch {
    return emptyUserSession;
  }
}

async function deleteUserSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}

async function requireAuth(): Promise<UserSessionPayload> {
  const session = await verifyUserSession();
  if (!session.userId) {
    throw new Error("Unauthorized");
  }
  return session;
}



export type { UserSessionPayload };
export { createUserSession, verifyUserSession, deleteUserSession, requireAuth };
