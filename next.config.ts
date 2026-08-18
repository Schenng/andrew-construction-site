import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the project root so a stray lockfile in the home directory
  // doesn't confuse Turbopack's workspace detection.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
