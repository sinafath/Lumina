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
      "@/ui/features": fileURLToPath(new URL("./apps/web/ui/features", import.meta.url)),
      "@/ui/features/*": fileURLToPath(new URL("./apps/web/ui/features/*", import.meta.url)),
      "@/ui/components/Layout": fileURLToPath(new URL("./apps/web/ui/components/Layout", import.meta.url)),
      "@/ui/components/Layout/*": fileURLToPath(new URL("./apps/web/ui/components/Layout/*", import.meta.url)),
      "@/ui/components/Buttons/GoogleButton": fileURLToPath(new URL("./apps/web/ui/components/Buttons/GoogleButton", import.meta.url)),
      "@/ui": fileURLToPath(new URL("./packages/ui", import.meta.url)),
      "@/i18n": fileURLToPath(new URL("./packages/shared/i18n", import.meta.url)),
      "@/search-params": fileURLToPath(new URL("./packages/shared/search-params", import.meta.url)),
      "@/search-params/*": fileURLToPath(new URL("./packages/shared/search-params/*", import.meta.url)),
      "@/types": fileURLToPath(new URL("./packages/shared/types", import.meta.url)),
      "@/types/*": fileURLToPath(new URL("./packages/shared/types/*", import.meta.url)),
      "@/ui/pages": fileURLToPath(new URL("./apps/web/ui/pages", import.meta.url)),
      "@/ui/styles": fileURLToPath(new URL("./apps/web/ui/styles", import.meta.url)),
      "server-only": fileURLToPath(new URL("./tests/lib/test-stubs/server-only.ts", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: [
      "tests/packages/ui/**/*.test.ts",
      "tests/packages/ui/**/*.test.tsx",
      "tests/packages/database/lib/**/*.test.ts",
      "tests/packages/database/schema/**/*.test.ts",
      "tests/packages/database/services/**/*.test.ts",
      "tests/actions/**/*.test.ts",
    ],
    setupFiles: [],
    exclude: ["tests/packages/ui/**/*.component.test.tsx", "tests/**/*.integration.test.ts"],
    testTimeout: 10_000,
    env: {
      SESSION_SECRET: "test-secret-at-least-32-chars-long!!",
    },
  },
});