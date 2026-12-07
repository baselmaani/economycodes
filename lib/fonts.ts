import { Manrope, Noto_Sans_Arabic } from "next/font/google";

/**
 * The site's fonts, declared once. The public and admin layouts share a
 * stylesheet chunk, so two declarations of one family with different
 * options both reach every page, and the later @font-face rules win.
 */

export const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: "variable",
});

export const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: "variable",
  // Not preloaded: next/font preloads per file, and the [locale] layout
  // serves every locale, so sv/en visitors would download the 160 KB
  // Arabic face too.
  preload: false,
  // Unpreloaded, the file arrives after first paint on mobile (~3.4 s on
  // slow 4G), and swapping it in then reflowed /ar by 0.42 CLS. "optional"
  // keeps the system's Arabic font for a page view that starts without it;
  // later loads use the cached file. No swap means nothing to size-match,
  // so the fallback is the native UI font (SF Arabic, Segoe UI, Noto)
  // rather than Arial scaled to Noto's Latin metrics.
  display: "optional",
  adjustFontFallback: false,
  fallback: ["system-ui", "sans-serif"],
});
