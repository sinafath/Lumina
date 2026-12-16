import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL(".", import.meta.url)),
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
