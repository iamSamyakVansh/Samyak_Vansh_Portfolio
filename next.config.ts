import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allows this workstation's LAN preview to load development assets.
  allowedDevOrigins: ["10.175.21.76"],
};

export default nextConfig;
