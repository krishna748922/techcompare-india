import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/techcompare-india",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
