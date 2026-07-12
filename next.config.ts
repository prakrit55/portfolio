import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // assetPrefix is no longer needed since your custom domain acts as the root!
};

export default nextConfig;
