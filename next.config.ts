import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The redesign was previewed at /v2 before it became the home page.
  async redirects() {
    return [{ source: "/v2", destination: "/", permanent: false }];
  },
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
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75, 85],
  },
};

export default nextConfig;
