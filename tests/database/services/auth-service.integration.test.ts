import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import prisma from "@/database/prisma/prisma";
import { hashPassword } from "@/database/lib/password";
import { loginUser } from "@/database/services/auth-service";

const runId = randomUUID();
const email = `lumina-auth-${runId}@example.test`;
const password = "correctpassword";

const messages = {
  invalidInput: "Invalid input",
  invalidCredentials: "Invalid credentials",
  emailTaken: "Email already taken",
  passwordMin: "Password too short",
  passwordsDoNotMatch: "Passwords do not match",
  nameRequired: "Name required",
  emailRequired: "Email required",
  invalidEmail: "Invalid email",
  passwordRequired: "Password required",
  tooManyAttempts: "Too many attempts",
};

let passwordHash = "";

beforeAll(async () => {
  passwordHash = await hashPassword(password);
  await prisma.user.create({ data: { email, passwordHash, role: "USER" } });
});

afterAll(async () => {
  await prisma.user.deleteMany({ where: { email } });
});

describe("auth-service vulnerability 4: account lockout", () => {
  it("rejects a correct login after repeated failed attempts", async () => {
    for (let i = 0; i < 3; i++) {
      await loginUser({ email, password: "wrongpassword" }, messages);
    }
    const result = await loginUser({ email, password }, messages);
    expect(result.success).toBe(false);
  });
});