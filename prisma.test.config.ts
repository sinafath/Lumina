import { config } from "dotenv";
import { defineConfig, env } from "prisma/config";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)));
config({ path: path.join(root, ".env.test") });

export default defineConfig({
  schema: path.join(root, "packages", "database", "prisma", "schema.prisma"),
  migrations: {
    path: path.join(root, "packages", "database", "prisma", "migrations"),
  },
  datasource: {
    url: env("TEST_DATABASE_URL"),
  },
});