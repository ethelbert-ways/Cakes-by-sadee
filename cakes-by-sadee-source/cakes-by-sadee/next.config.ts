import type { NextConfig } from "next";

/**
 * Cakes by Sadee is a static, frontend-only site.
 * `output: "export"` writes plain HTML/CSS/JS to `out/`, which Vercel (or any
 * static host) serves directly. Images go through a custom loader so that
 * Unsplash/remote photos are resized by their own CDN instead of a server.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    qualities: [60, 72, 80],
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
