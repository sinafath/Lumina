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
      "@/i18n": fileURLToPath(new URL("./packages/shared/i18n", import.meta.url)),
      "@/ui/pages": fileURLToPath(new URL("./apps/web/ui/pages", import.meta.url)),
      "@/ui/styles": fileURLToPath(new URL("./apps/web/ui/styles", import.meta.url)),
      "server-only": fileURLToPath(new URL("./tests/lib/test-stubs/server-only.ts", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.integration.test.ts"],
    setupFiles: ["tests/packages/database/setup-database.ts"],
    testTimeout: 30_000,
    hookTimeout: 15_000,
    fileParallelism: false,
    isolate: false,
  },
});