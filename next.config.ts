import type { NextConfig } from "next";


const nextConfig: NextConfig = {
  cacheComponents: true,
   images: {
     remotePatterns: [new URL(`${process.env.NEXT_PUBLIC_STORAGE_CDN_URL}/**`)],
     deviceSizes:[384, 640, 1080, 1920]
  },
};

export default nextConfig;
