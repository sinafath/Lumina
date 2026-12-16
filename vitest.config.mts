import { config as loadDotenv } from "dotenv";
import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

loadDotenv({ path: ".env.test" });
loadDotenv({ path: ".env" });

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL(".", import.meta.url)),
      "server-only": fileURLToPath(new URL("./tests/test-stubs/server-only.ts", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.integration.test.ts"],
    setupFiles: ["tests/database/setup-database.ts"],
    testTimeout: 30_000,
    hookTimeout: 15_000,
    fileParallelism: false,
    isolate: false,
  },
});
