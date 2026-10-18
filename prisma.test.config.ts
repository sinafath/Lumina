import { config } from "dotenv";
import { defineConfig, env } from "prisma/config";

config({ path: ".env.test" });

export default defineConfig({
  schema: "database/prisma/schema.prisma",
  migrations: {
    path: "database/prisma/migrations",
  },
  datasource: {
    url: env("TEST_DATABASE_URL"),
  },
});
