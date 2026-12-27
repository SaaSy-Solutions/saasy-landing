import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  env: { NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()) },
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
};

export default nextConfig;
