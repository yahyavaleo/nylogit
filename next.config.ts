import type { NextConfig } from "next";

/**
 * nylogit.com: a static site, exported to `out/` and served from Cloudflare Pages. No server, so nothing here may need
 * one at request time.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  devIndicators: false,
  // Tailwind runs as Turbopack's loader for CSS, as the project was set up.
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
