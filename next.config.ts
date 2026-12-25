import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  ...(process.env.VERCEL
    ? {}
    : {
        experimental: {
          turbopackPluginRuntimeStrategy: "forceWorkerThreads",
        },
      }),
  async headers() {
    return [
      {
        source: "/(api|draft|preview|staging)/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/categories/flame-resistant-workwear",
        destination: "/categories/protective-clothing",
        permanent: true,
      },
      {
        source: "/categories/hi-vis-weatherwear",
        destination: "/categories/safety-vests",
        permanent: true,
      },
      {
        source: "/categories/safety-gloves",
        destination: "/categories/hand-protection",
        permanent: true,
      },
      {
        source: "/categories/safety-helmets",
        destination: "/categories/head-protection",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
