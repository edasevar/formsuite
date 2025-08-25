import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // make Turbopack treat this project directory as the root
    root: __dirname,
  },
};

export default nextConfig;
