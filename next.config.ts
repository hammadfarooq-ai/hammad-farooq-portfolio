import type { NextConfig } from "next";

/**
 * Runs as a Node.js app on Hostinger. Pages are still pre-rendered at build time; the server
 * is needed for /api/contact, so this must not go back to `output: "export"`.
 */
const nextConfig: NextConfig = {
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Images in public/ are already resized WebP files.
    unoptimized: true,
  },
  experimental: {
    // Run Turbopack's PostCSS/loader evaluation in worker threads instead of child
    // processes talking over a loopback TCP socket. Hostinger's build sandbox blocks
    // those local connections ("Node.js worker processes could not connect to Turbopack").
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  redirects() {
    // One canonical host: www -> bare domain.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.hammadfarooq.net" }],
        destination: "https://hammadfarooq.net/:path*",
        permanent: true,
      },
    ];
  },
  headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/:dir(brand|certificates)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
    ];
  },
};

export default nextConfig;
