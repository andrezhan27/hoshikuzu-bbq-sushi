import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  images: { qualities: [75, 85] },
  turbopack: { root: process.cwd() },
  async headers() {
    return [
      {
        source: "/images/menu-charcoal-v3/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default config;
