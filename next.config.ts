import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

import { articleRedirects } from "./config/article-redirects";
import { legacyRedirects } from "./config/legacy-redirects";
import { serviceRedirects } from "./config/service-redirects";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Trimmed from Next's default deviceSizes (up to 3840px) to match actual
    // usage. Most images top out at a phone/small-tablet width; the app
    // screenshots on /bokforingsprogram render up to 720px wide, so 1440
    // keeps their small UI text sharp on 2x screens.
    deviceSizes: [640, 750, 828, 1080, 1440],
    // Images uploaded through the admin dashboard's media library.
    remotePatterns: [new URL("https://*.public.blob.vercel-storage.com/**")],
  },
  experimental: {
    // Required because the root layout lives under app/[locale]/layout.tsx
    // (a dynamic segment) -- see app/global-not-found.tsx.
    globalNotFound: true,
  },
  async redirects() {
    return [...legacyRedirects, ...serviceRedirects, ...articleRedirects];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // The site uses none of these browser features.
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
        ],
      },
      {
        // Site images in public/media. next/image passes this max-age on to
        // its optimized copies; without it they were revalidated on every
        // view. A replaced file shows within a week.
        source: "/media/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
