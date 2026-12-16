import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import prisma from "@/database/prisma/prisma";
import { deleteUserAccount } from "@/database/services/user-service";

const runId = randomUUID();
const emailPrefix = `lumina-del-${runId}-`;

beforeAll(async () => {
  // no-op; users created per test
});

afterAll(async () => {
  await prisma.user.deleteMany({ where: { email: { startsWith: emailPrefix } } });
});

describe("user-service vulnerability 13: unauthorized deletion", () => {
  it("rejects account deletion without authorization", async () => {
    const user = await prisma.user.create({
      data: { email: `${emailPrefix}target@example.test`, role: "USER" },
    });
    await expect(deleteUserAccount(user.id)).rejects.toThrow();
  });
});