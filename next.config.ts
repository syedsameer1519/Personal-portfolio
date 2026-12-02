import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath: process.env.GITHUB_ACTIONS === "true" ? "/Personal-portfolio" : undefined,
  trailingSlash: true,
};

export default nextConfig;
