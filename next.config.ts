import type { NextConfig } from "next";

const LEGACY_HOST = "taegye.vercel.app";
const CANONICAL_ORIGIN = "https://taegye.co.kr";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

/** Lets the back/forward cache work. `no-store` is what blocks it. */
const documentCache = {
  key: "Cache-Control",
  value: "private, no-cache, max-age=0, must-revalidate",
};

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: LEGACY_HOST }],
        destination: `${CANONICAL_ORIGIN}/`,
        permanent: true,
      },
      {
        source: "/:path+",
        has: [{ type: "host", value: LEGACY_HOST }],
        destination: `${CANONICAL_ORIGIN}/:path+`,
        permanent: true,
      },
      { source: "/new/drain-tower-100", destination: "/new/drain-tower-20", permanent: true },
      { source: "/new/drain-tower-120", destination: "/new/drain-tower-40", permanent: true },
      { source: "/new/drain-tower-160", destination: "/new/drain-tower-80", permanent: true },
      { source: "/new/drain-tower-230", destination: "/new/drain-tower-80", permanent: true },
      { source: "/new/cascade-purple", destination: "/new/cascade-silver", permanent: true },
      { source: "/legal", destination: "/", permanent: true },
      { source: "/legal/", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/", headers: [...securityHeaders, documentCache] },
      { source: "/new", headers: [...securityHeaders, documentCache] },
      { source: "/:path*", headers: securityHeaders },
    ];
  },
};

export default nextConfig;
