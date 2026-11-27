import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  typescript: { ignoreBuildErrors: true },
  cacheComponents: false,
  partialPrefetching: false,
  /* turbopack css loader removed - styles are plain CSS */
};

export default nextConfig;
