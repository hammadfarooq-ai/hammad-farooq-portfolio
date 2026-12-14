import type { NextConfig } from "next";

/**
 * Static export for Hostinger shared/web hosting (Apache, files in public_html).
 * The site has no server-only features: every page is pre-rendered, the contact
 * form opens the visitor's email app, and images are pre-optimised WebP/PNG files.
 * Security and cache headers live in public/.htaccess (Next.js `headers()` does
 * not apply to a static export).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  experimental: {
    // Run Turbopack's PostCSS/loader evaluation in worker threads instead of child
    // processes talking over a loopback TCP socket. Hostinger's build sandbox blocks
    // those local connections ("Node.js worker processes could not connect to Turbopack").
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

export default nextConfig;
