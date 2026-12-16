import type { NextConfig } from "next";
import path from "node:path";
import optimizeLocales from "@react-aria/optimize-locales-plugin";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const localeOptimization = optimizeLocales.turbopack({
  locales: ["en-US", "fa-IR"],
});

const rules = JSON.parse(JSON.stringify(localeOptimization.rules));

const cacheHandlerPath = path.join(
  process.cwd(),
  "database/lib/cache/cache-handler.ts",
);

const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheHandlers: {
    default: cacheHandlerPath,
    remote: cacheHandlerPath,
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb",
    },
  },
  images: {
    remotePatterns: [
      new URL(`${process.env.NEXT_PUBLIC_STORAGE_CDN_URL}/**`),
    ],
    deviceSizes: [384, 640, 1080, 1920],
  },
  turbopack: {
    rules,
  },
};

export default withBundleAnalyzer(nextConfig);
