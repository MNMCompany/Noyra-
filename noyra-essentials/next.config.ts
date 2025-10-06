import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  i18n: {
    locales: ["en", "nl", "fr"],
    defaultLocale: "en",
  },
};

export default nextConfig;
