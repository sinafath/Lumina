// import { config } from "dotenv";

// config({ path: ".env.test" });

// const testDatabaseUrl = process.env.TEST_DATABASE_URL?.trim();

// if (!testDatabaseUrl) {
//   throw new Error("TEST_DATABASE_URL must point to a dedicated PostgreSQL test database.");
// }

// let testDatabase: URL;

// try {
//   testDatabase = new URL(testDatabaseUrl);
// } catch {
//   throw new Error("TEST_DATABASE_URL must be a valid PostgreSQL connection URL.");
// }

// if (!["postgres:", "postgresql:"].includes(testDatabase.protocol)) {
//   throw new Error("TEST_DATABASE_URL must use the PostgreSQL protocol.");
// }
