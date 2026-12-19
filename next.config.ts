import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/orion13tools",
  poweredByHeader: false,
  reactStrictMode: true,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
