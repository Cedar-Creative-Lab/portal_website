import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

// Lets phones on the same Wi-Fi use the dev server through this computer's own addresses.
const lanAddresses = Object.values(networkInterfaces())
  .flatMap((addresses) => addresses ?? [])
  .filter((address) => address.family === "IPv4" && !address.internal)
  .map((address) => address.address);

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: __dirname },
  allowedDevOrigins: lanAddresses,
};

export default nextConfig;
