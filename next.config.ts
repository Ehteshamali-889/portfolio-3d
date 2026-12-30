import type { NextConfig } from "next";

const config: NextConfig = {
  // Lets Lighthouse and browser tools map the shipped code back to source.
  productionBrowserSourceMaps: true,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    const safe = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    ];
    return [{ source: "/:path*", headers: safe }];
  },
};

export default config;
