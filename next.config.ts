import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Dev server is bound to 0.0.0.0; allow the preview host to load client assets.
  allowedDevOrigins: ["127.0.0.1"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  outputFileTracingIncludes: {
    "/*": ["./content/**/*"],
  },
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "www.katwainwright.com" }],
        destination: "https://katwainwright.com",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.katwainwright.com" }],
        destination: "https://katwainwright.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
