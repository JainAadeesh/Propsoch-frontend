import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["i.ytimg.com"],
    // default allowed sizes/qualities can remain; add any extra sizes if needed
  },
};

export default nextConfig;
