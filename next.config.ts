import type { NextConfig } from "next";

const wpImageDomain = process.env.WP_IMAGE_DOMAIN ?? "karyapratamapackaging.com";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: wpImageDomain,
      },
    ],
  },
};

export default nextConfig;
