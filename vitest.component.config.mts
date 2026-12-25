import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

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
    environment: "jsdom",
    include: ["tests/ui/**/*.component.test.tsx"],
    setupFiles: ["./tests/test-setup.ts"],
    testTimeout: 15_000,
  },
});