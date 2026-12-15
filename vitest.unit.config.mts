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
    include: [
      "ui/**/*.test.ts",
      "ui/**/*.test.tsx",
      "database/lib/**/*.test.ts",
    ],
    setupFiles: [],
    testTimeout: 10_000,
  },
});