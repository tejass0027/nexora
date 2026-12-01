import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the in-app preview browser load dev assets via 127.0.0.1.
  allowedDevOrigins: ["127.0.0.1"],
  // The embedded dev database ships WebAssembly; load it from node_modules as-is.
  serverExternalPackages: ["@electric-sql/pglite"],
  cacheComponents: true,
  partialPrefetching: true,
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
