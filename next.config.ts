import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The generated client in src/generated imports this package by name.
  // pnpm does not hoist it unless it is a direct dependency, and Turbopack
  // should load it from node_modules instead of bundling the Prisma runtime.
  serverExternalPackages: [
    "@prisma/client-runtime-utils",
    "@prisma/adapter-neon",
    "sharp",
    "heic-convert",
    "@aws-sdk/client-s3",
    "@aws-sdk/s3-request-presigner",
    "@pdf-lib/fontkit",
    "qrcode",
  ],
  outputFileTracingIncludes: {
    "/api/shares": ["./assets/fonts/NotoSansHebrew-Regular.ttf"],
  },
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
