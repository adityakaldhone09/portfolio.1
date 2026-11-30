import { withReticle } from '@reticlehq/next';
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false, // disabled to prevent double-mount issues with Three.js
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default withReticle(nextConfig, { sourceMapping: false });
