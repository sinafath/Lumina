import type { NextConfig } from "next";
import path from "node:path";

const cacheHandlerPath = path.join(
  process.cwd(),
  "../../packages/database/lib/redis/cache-handler.ts",
);

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  cacheComponents: true,
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;