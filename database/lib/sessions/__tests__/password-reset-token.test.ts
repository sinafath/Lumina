import { describe, expect, it } from "vitest";
import { SignJWT } from "jose";
import {
  createPasswordResetToken,
  verifyPasswordResetToken,
} from "@/database/lib/sessions/password-reset-token";
import { encodedKey } from "@/database/lib/sessions/shared";

describe("password reset token security", () => {
  it("verifies a valid token", async () => {
    const token = await createPasswordResetToken({
      userId: "1",
      email: "a@b.com",
    });
    const payload = await verifyPasswordResetToken(token);
    expect(payload).not.toBeNull();
    expect(payload?.userId).toBe("1");
  });

  it("rejects a tampered token", async () => {
    const token = await createPasswordResetToken({
      userId: "1",
      email: "a@b.com",
    });
    const tampered = token.slice(0, -3) + "abc";
    expect(await verifyPasswordResetToken(tampered)).toBeNull();
  });

  it("rejects an expired token", async () => {
    const expired = await new SignJWT({ userId: "1", email: "a@b.com" })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt(Math.floor(Date.now() / 1000) - 3600)
      .setExpirationTime(Math.floor(Date.now() / 1000) - 1800)
      .sign(encodedKey);
    expect(await verifyPasswordResetToken(expired)).toBeNull();
  });

  it("documents that tokens are reusable (no single-use enforcement)", async () => {
    const token = await createPasswordResetToken({
      userId: "1",
      email: "a@b.com",
    });
    const first = await verifyPasswordResetToken(token);
    const second = await verifyPasswordResetToken(token);
    expect(first).not.toBeNull();
    expect(second).not.toBeNull();
  });
});