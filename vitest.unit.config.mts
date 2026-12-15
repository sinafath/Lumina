import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL(".", import.meta.url)),
      "server-only": fileURLToPath(new URL("./ui/test-stubs/server-only.ts", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: [
      "ui/**/*.test.ts",
      "ui/**/*.test.tsx",
      "database/lib/**/*.test.ts",
      "database/services/**/*.test.ts",
      "actions/**/*.test.ts",
    ],
    setupFiles: [],
    testTimeout: 10_000,
    env: {
      SESSION_SECRET: "test-secret-at-least-32-chars-long!!",
    },
  },
});