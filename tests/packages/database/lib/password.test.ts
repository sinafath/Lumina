import { describe, expect, it } from "vitest";

import { hashPassword, verifyPassword } from "@/database/lib/password";

describe("password behavior", () => {
  it("verifies a password that was hashed", async () => {
    const password = "correct horse battery staple";
    const hashed = await hashPassword(password);

    await expect(verifyPassword(hashed, password)).resolves.toBe(true);
  });

  it("returns false for a wrong password", async () => {
    const hashed = await hashPassword("secret");

    await expect(verifyPassword(hashed, "wrong")).resolves.toBe(false);
  });
});

describe("password empty/large input", () => {
  it("rejects an empty password", async () => {
    await expect(hashPassword("")).rejects.toThrow();
  });

  it("rejects a very large password", async () => {
    await expect(hashPassword("a".repeat(100000))).rejects.toThrow();
  });

  it("returns false for a malformed hash instead of throwing", async () => {
    await expect(verifyPassword("not-a-hash", "password")).resolves.toBe(false);
  });
});
