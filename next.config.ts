import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";
import { deviceSizes, imageSizes } from "./scripts/image-widths.mjs";

// Lets phones on the same Wi-Fi use the dev server through this computer's own addresses.
const lanAddresses = Object.values(networkInterfaces())
  .flatMap((addresses) => addresses ?? [])
  .filter((address) => address.family === "IPv4" && !address.internal)
  .map((address) => address.address);

const nextConfig: NextConfig = {
  // Plain files in out/, so the site can live on free static hosting.
  output: "export",
  trailingSlash: true,
  basePath: process.env.BASE_PATH || undefined,
  images: { loader: "custom", loaderFile: "./src/image-loader.ts", deviceSizes, imageSizes },
  turbopack: { root: __dirname },
  allowedDevOrigins: lanAddresses,
};

export default nextConfig;
