import { afterAll, beforeAll } from "vitest";
import { config } from "dotenv";

config({ path: ".env.test" });
config({ path: ".env" });

const testDatabaseUrl = process.env.TEST_DATABASE_URL?.trim();

if (!testDatabaseUrl) {
  throw new Error("TEST_DATABASE_URL must point to a dedicated PostgreSQL test database.");
}

// Use the test database even though NODE_ENV is not "test", so rate-limit bypass is off.
(process.env as { DATABASE_URL?: string }).DATABASE_URL = testDatabaseUrl;
(process.env as { NODE_ENV?: string }).NODE_ENV = "development";
delete (process.env as { VITEST?: string }).VITEST;

let testDatabase: URL;
try {
  testDatabase = new URL(testDatabaseUrl);
} catch {
  throw new Error("TEST_DATABASE_URL must be a valid PostgreSQL connection URL.");
}

if (!["postgres:", "postgresql:"].includes(testDatabase.protocol)) {
  throw new Error("TEST_DATABASE_URL must use the PostgreSQL protocol.");
}

import prisma from "@/database/prisma/prisma";

beforeAll(async () => {
  await prisma.$connect();
  await prisma.$queryRaw`SELECT 1`;
});

afterAll(async () => {
  await prisma.$disconnect();
});
