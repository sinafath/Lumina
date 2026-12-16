import { describe, expect, it } from "vitest";

import { hashPassword, verifyPassword } from "@/database/lib/password";

describe("password hashing", () => {
  it("hashes to a non-plaintext string", async () => {
    const hash = await hashPassword("secret123");
    expect(typeof hash).toBe("string");
    expect(hash).not.toBe("secret123");
    expect(hash.length).toBeGreaterThan(0);
  });

  it("produces different hashes for the same password (salt)", async () => {
    const a = await hashPassword("secret123");
    const b = await hashPassword("secret123");
    expect(a).not.toBe(b);
  });

  it("verifies the correct password", async () => {
    const hash = await hashPassword("secret123");
    expect(await verifyPassword(hash, "secret123")).toBe(true);
  });

  it("rejects a wrong password", async () => {
    const hash = await hashPassword("secret123");
    expect(await verifyPassword(hash, "wrong")).toBe(false);
  });

  it("handles empty password", async () => {
    const hash = await hashPassword("");
    expect(await verifyPassword(hash, "")).toBe(true);
    expect(await verifyPassword(hash, "x")).toBe(false);
  });

  it("handles unicode password", async () => {
    const pw = "pässwörd-🔑";
    const hash = await hashPassword(pw);
    expect(await verifyPassword(hash, pw)).toBe(true);
    expect(await verifyPassword(hash, "other")).toBe(false);
  });
});
