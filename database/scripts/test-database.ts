import "server-only";
import "dotenv/config";
import prisma from "../prisma/prisma";

async function testDatabase() {
  try {
    await prisma.$connect();
    await prisma.$queryRaw`SELECT 1`;
    console.log("Prisma PostgreSQL connection successful.");
  } catch (error) {
    console.error("Prisma PostgreSQL connection failed:", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

void testDatabase();
