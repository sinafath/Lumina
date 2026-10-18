import { existsSync, readFileSync } from "node:fs";
import { config, parse } from "dotenv";

config({ path: ".env.test" });

const testDatabaseUrl = process.env.TEST_DATABASE_URL?.trim();

if (!testDatabaseUrl) {
  throw new Error("TEST_DATABASE_URL must point to a dedicated PostgreSQL test database.");
}

let testDatabase: URL;

try {
  testDatabase = new URL(testDatabaseUrl);
} catch {
  throw new Error("TEST_DATABASE_URL must be a valid PostgreSQL connection URL.");
}

if (!["postgres:", "postgresql:"].includes(testDatabase.protocol)) {
  throw new Error("TEST_DATABASE_URL must use the PostgreSQL protocol.");
}

const environmentDatabaseUrl = process.env.DATABASE_URL?.trim();
const fileDatabaseUrl = existsSync(".env")
  ? parse(readFileSync(".env")).DATABASE_URL?.trim()
  : undefined;
const applicationDatabaseUrl =
  environmentDatabaseUrl && environmentDatabaseUrl !== testDatabaseUrl
    ? environmentDatabaseUrl
    : fileDatabaseUrl;

if (applicationDatabaseUrl) {
  let applicationDatabase: URL;

  try {
    applicationDatabase = new URL(applicationDatabaseUrl);
  } catch {
    throw new Error("DATABASE_URL must be a valid URL when running integration tests.");
  }

  if (
    testDatabase.host === applicationDatabase.host &&
    testDatabase.pathname === applicationDatabase.pathname
  ) {
    throw new Error("TEST_DATABASE_URL must not point to the database configured by DATABASE_URL.");
  }
} else if (!/test/i.test(decodeURIComponent(testDatabase.pathname.replace(/^\/+/, "")))) {
  throw new Error("Without DATABASE_URL, the test database name must contain 'test'.");
}

process.env.DATABASE_URL = testDatabaseUrl;
