import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'standalone',
  env: {
    CONFIG_VERSION: process.env.CONFIG_VERSION,
  },
};

export default nextConfig;
