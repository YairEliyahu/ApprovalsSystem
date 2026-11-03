import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The generated client in src/generated imports this package by name.
  // pnpm does not hoist it unless it is a direct dependency, and Turbopack
  // should load it from node_modules instead of bundling the Prisma runtime.
  serverExternalPackages: ["@prisma/client-runtime-utils", "@prisma/adapter-neon"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
