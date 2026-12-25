import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/database/generated/prisma/client";

const isTestEnvironment = process.env.NODE_ENV === "test";
const testDatabaseUrl = "TEST_DATABASE_URL";
const databaseUrl = "DATABASE_URL";
const variableName = isTestEnvironment ?
     testDatabaseUrl : databaseUrl
const connectionString = isTestEnvironment
  ? process.env[testDatabaseUrl]
  : process.env[databaseUrl];
if (!connectionString) {
  throw new Error(`${variableName} must be set before using Prisma.`);
}

if (!/^postgres(?:ql)?:\/\//.test(connectionString)) {
  throw new Error(`${variableName} must be a PostgreSQL TCP connection string.`);
}

const adapter = new PrismaPg({ connectionString });
const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient;
};

const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    transactionOptions: {
      maxWait: 5_000,
    },
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;
