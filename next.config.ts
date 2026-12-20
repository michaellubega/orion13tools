import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Keep the standalone GitHub Pages build working, while allowing the main
  // Orion13 site to mount this same export at /tools/.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "/orion13tools",
  poweredByHeader: false,
  reactStrictMode: true,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
