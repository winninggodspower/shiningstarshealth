import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/blog-1",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/book-online",
        destination: "/book",
        permanent: true,
      },
      {
        source: "/book-appointment",
        destination: "/book",
        permanent: true,
      },
      {
        source: "/service-page/:path*",
        destination: "/book",
        permanent: true,
      },
      {
        source: "/booking-calendar/:path*",
        destination: "/book",
        permanent: true,
      },
      {
        source: "/booking-form",
        destination: "/book",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
