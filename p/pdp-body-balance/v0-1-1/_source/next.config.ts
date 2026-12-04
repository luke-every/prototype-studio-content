import type { NextConfig } from "next";

// /push builds the prototype for Prototype Studio with STUDIO_BASE_PATH set to the address the studio will serve it
// from, so it runs there exactly as it does in `next dev`. Without it (dev, a normal build) nothing changes.
const studioBase = process.env.STUDIO_BASE_PATH;

const nextConfig: NextConfig = {
  turbopack: {
    // Written by the studio: tags each element of this project's own files with where it is written, while the page is built in development or pushed to the studio, so a change made on the canvas is written to that element.
    rules: { "*.tsx": { ...(process.env.STUDIO_BASE_PATH ? {} : { condition: "development" }), loaders: [process.cwd() + "/studio-loc-loader.cjs"] } },
  },
  devIndicators: false,
  // Lets a phone on the same wifi open the dev server at <this-mac>.local (Next blocks other hosts by default).
  allowedDevOrigins: ["*.local"],
  ...(studioBase ? { output: "export", basePath: studioBase } : {}),
  images: {
    unoptimized: Boolean(studioBase),
    remotePatterns: [
      { protocol: "https", hostname: "a.storyblok.com" },
      { protocol: "https", hostname: "cdn.shopify.com" },
    ],
  },
};

export default nextConfig;
