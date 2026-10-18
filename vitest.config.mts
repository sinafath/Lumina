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
    include: ["database/tests/**/*.integration.test.ts"],
    setupFiles: ["database/tests/setup-database.ts"],
    testTimeout: 30_000,
    hookTimeout: 15_000,
    fileParallelism: false,
    isolate: false,
  },
});
