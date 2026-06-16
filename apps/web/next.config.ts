import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const thisFile = fileURLToPath(import.meta.url);
const thisDir = path.dirname(thisFile);
const workspaceRoot = path.resolve(thisDir, "../..");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@aeos/contracts"],
  turbopack: {
    root: workspaceRoot,
  },
};

export default nextConfig;
