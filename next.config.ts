import type { NextConfig } from "next";

// Set once a custom domain is attached on Vercel (e.g. houseaffair.in).
const PROD_HOST = process.env.VERCEL_PROJECT_PRODUCTION_URL;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The old Django site used trailing slashes; keep them so existing URLs and backlinks stay valid.
  trailingSlash: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  async redirects() {
    const legacy = [
      { source: "/static/images/:file*", destination: "/images/:file*", permanent: true },
      { source: "/gallery/category/:slug*", destination: "/gallery/", permanent: true },
      { source: "/contact/submit", destination: "/contact/", permanent: true },
      { source: "/about.html", destination: "/about/", permanent: true },
      { source: "/blog/:path*", destination: "/insights/", permanent: true },
      { source: "/palam-vihar", destination: "/areas/palam-vihar/", permanent: true },
    ];
    // Every *.vercel.app production URL would otherwise serve a duplicate of the site.
    const vercelDupes =
      process.env.VERCEL_ENV === "production" && PROD_HOST && !PROD_HOST.endsWith(".vercel.app")
        ? [{ source: "/:path*", has: [{ type: "host" as const, value: ".+\\.vercel\\.app" }], destination: `https://${PROD_HOST}/:path*`, permanent: true }]
        : [];
    return [...legacy, ...vercelDupes];
  },
  async headers() {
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
    ];
  },
};

export default nextConfig;
