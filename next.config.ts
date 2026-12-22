import type { NextConfig } from "next";

// Keep search engines away until launch: see ALLOW_INDEXING in src/lib/site.ts.
const allowIndexing = process.env.ALLOW_INDEXING === "true";

const nextConfig: NextConfig = {
  async headers() {
    return allowIndexing ? [] : [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  // The catalog files are read at request time, so they must be deployed with the server code.
  outputFileTracingIncludes: { "/*": ["./data/catalog/**/*"] },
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
