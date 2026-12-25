import { config as loadDotenv } from "dotenv";
import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

loadDotenv({ path: ".env.test" });
loadDotenv({ path: ".env" });

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./apps/web", import.meta.url)),
      "@/database": fileURLToPath(new URL("./packages/database", import.meta.url)),
      "@/ui": fileURLToPath(new URL("./packages/ui", import.meta.url)),
      "@/ui/pages": fileURLToPath(new URL("./apps/web/ui/pages", import.meta.url)),
      "@/ui/styles": fileURLToPath(new URL("./apps/web/ui/styles", import.meta.url)),
      "server-only": fileURLToPath(new URL("./tests/test-stubs/server-only.ts", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: [
      "tests/ui/**/*.test.ts",
      "tests/ui/**/*.test.tsx",
      "tests/database/lib/**/*.test.ts",
      "tests/database/schema/**/*.test.ts",
      "tests/database/services/**/*.test.ts",
      "tests/actions/**/*.test.ts",
    ],
    setupFiles: [],
    exclude: ["tests/ui/**/*.component.test.tsx", "tests/**/*.integration.test.ts"],
    testTimeout: 10_000,
    env: {
      SESSION_SECRET: "test-secret-at-least-32-chars-long!!",
    },
  },
});