import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { z } from "zod";
import { encodedKey, getCookieOptions } from "./session-shared";

const checkoutSessionPayloadSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  phoneNumber: z.string(),
  specialRequests: z.string(),
});

type CheckoutSessionPayload = z.infer<typeof checkoutSessionPayloadSchema>;

const emptyCheckoutSession: CheckoutSessionPayload = {
  firstName: "",
  lastName: "",
  phoneNumber: "",
  specialRequests: "",
};

async function createCheckoutSession(payload: CheckoutSessionPayload) {
  const sessionToken = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(encodedKey);

  const cookieStore = await cookies();
  cookieStore.set("checkout_session", sessionToken, getCookieOptions());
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

async function deleteCheckoutSession() {
  const cookieStore = await cookies();
  cookieStore.delete("checkout_session");
}

export type { CheckoutSessionPayload };
export { createCheckoutSession, verifyCheckoutSession, deleteCheckoutSession };
