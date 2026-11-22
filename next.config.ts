import type { NextConfig } from "next";

// The store stylesheet is plain CSS (design tokens + layout), so no Tailwind
// loader is required. Keeping this config minimal avoids an extra build-time
// dependency that Turbopack cannot resolve reliably on Windows.
const nextConfig: NextConfig = {
  cacheComponents: false,
  partialPrefetching: false,
};

export default nextConfig;
