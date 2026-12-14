import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { z } from "zod";

const encodedKey = new TextEncoder().encode(process.env.SESSION_SECRET!);

const resetTokenPayloadSchema = z.object({
  userId: z.string(),
  email: z.string(),
});

type ResetTokenPayload = z.infer<typeof resetTokenPayloadSchema>;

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

export type { ResetTokenPayload };
export { createPasswordResetToken, verifyPasswordResetToken };
