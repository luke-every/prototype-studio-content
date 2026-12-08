import type { NextConfig } from "next";

// TODO(lift): prototype hosting only — Prototype Studio serves a static export from a sub-path, so the production
// build emits relative asset URLs, and the API route (which a static export can't run) is left out; see
// StaticProductApi. The real app keeps the default server build.
const isExport = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  turbopack: {
    // Written by the studio: tags each element of this project's own files with where it is written, while the page is built in development or pushed to the studio, so a change made on the canvas is written to that element.
    rules: { "*.tsx": { ...(process.env.STUDIO_BASE_PATH ? {} : { condition: "development" }), loaders: [process.cwd() + "/studio-loc-loader.cjs"] } },
  },
  devIndicators: false,
  // Lets a phone on the same wifi open the dev server at <this-mac>.local (Next blocks other hosts by default).
  allowedDevOrigins: ["*.local"],
  output: isExport ? "export" : undefined,
  assetPrefix: isExport ? "." : undefined,
  // route.ts is a ".ts" file; the pages and layouts are ".tsx", so this drops only the route handlers from the export.
  pageExtensions: isExport ? ["tsx"] : undefined,
  images: {
    // Local images are referenced as "img/x.png" (relative, no leading slash) so they resolve under the studio's sub-path.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "a.storyblok.com" },
      { protocol: "https", hostname: "cdn.shopify.com" },
    ],
  },
};

export default nextConfig;
