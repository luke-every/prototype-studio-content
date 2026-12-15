import type { NextConfig } from "next";
import { resolve } from "node:path";

// /push builds the prototype for Prototype Studio with STUDIO_BASE_PATH set to the address the studio will serve it
// from, so it runs there exactly as it does in `next dev`. Without it (dev, a normal build) nothing changes.
const studioBase = process.env.STUDIO_BASE_PATH;

const nextConfig: NextConfig = {
  devIndicators: false,
  // Lets a phone on the same wifi open the dev server at <this-mac>.local (Next blocks other hosts by default).
  allowedDevOrigins: ["*.local"],
  ...(studioBase ? { output: "export", basePath: studioBase } : {}),
  // In development the studio's address (`/`) goes to the page from the server, so the frame loads the page itself once: `app/page.tsx` goes there from the
  // browser, which left an empty page showing while the dev server made the page it went to. A static export has no redirects, and keeps that one. German is the
  // shop's own language (`MARKET`, lib/fake-shop/market.ts); `?lang=` asks for another, and one that isn't a language is English, as `app/page.tsx` has it.
  ...(studioBase
    ? {}
    : {
        async redirects() {
          const to = (language: string) => `/${language}/collections/all-products`;
          return [
            { source: "/", has: [{ type: "query" as const, key: "lang", value: "(?<lang>en|de|nl|fr)" }], destination: "/:lang/collections/all-products", permanent: false },
            { source: "/", has: [{ type: "query" as const, key: "lang" }], destination: to("en"), permanent: false },
            { source: "/", destination: to("de"), permanent: false },
          ];
        },
      }),
  turbopack: {
    // Written by the studio: tags each element of this project's own files with where it is written, while the page is built in development or pushed to the studio, so a change made on the canvas is written to that element.
    rules: { "*.tsx": { ...(process.env.STUDIO_BASE_PATH ? {} : { condition: "development" }), loaders: [process.cwd() + "/studio-loc-loader.cjs"] } },
    // Production's files are imported from ~/Claude/every-website-main (see "paths" in tsconfig.json), so the bundler's
    // root has to cover it as well as this folder: ~/Claude/prototypes/<name> -> ~/Claude.
    root: resolve(process.cwd(), "../.."),
    // The CMS package's server entry carries a Server Action, which a static export refuses. This stands in for it.
    // sonner: production's own copy, so the toaster rendered here and the toasts production's hooks raise are one module.
    resolveAlias: { "@storyblok/react/rsc": "./src/lib/storyblok-rsc.ts", sonner: "../../every-website-main/node_modules/sonner" },
  },
  // The address the studio serves a pushed build from, for files of the prototype's own (`public/`) that a page names itself: a plain <img> or an unoptimised next/image doesn't add it.
  env: { NEXT_PUBLIC_BASE_PATH: studioBase ?? "" },
  images: {
    unoptimized: Boolean(studioBase),
    remotePatterns: [
      { protocol: "https", hostname: "a.storyblok.com" },
      { protocol: "https", hostname: "cdn.shopify.com" },
    ],
  },
};

export default nextConfig;
