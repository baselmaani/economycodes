import type { Metadata } from "next";

import type { AppLocale } from "@/i18n/routing";
import type { PartialAlternateLinks } from "@/lib/routes";
import { getDefaultOgImageUrl, size as ogImageSize } from "@/lib/seo/og-image";
import { siteUrl } from "@/lib/site";

// ar_AR is Facebook's generic Arabic locale: the audience is Arabic speakers in
// Sweden, not Saudi Arabia.
const ogLocaleMap: Record<AppLocale, string> = {
  sv: "sv_SE",
  en: "en_US",
  ar: "ar_AR",
};

export interface BuildMetadataOptions {
  locale: AppLocale;
  title: string;
  description: string;
  /**
   * Alternates map produced by getAlternateLinks()/getServiceAlternateLinks().
   * A language missing from it (an untranslated article) gets no hreflang.
   */
  alternates: PartialAlternateLinks;
  /** Absolute image URL for social sharing; falls back to the default OG image. */
  ogImage?: string;
  /** Set from the admin dashboard: keeps the page out of search results (and the sitemap). */
  noindex?: boolean;
  /** Marks the page as an article for social cards (og:type article + dates). */
  article?: {
    publishedTime: string;
    modifiedTime?: string;
    authors?: string[];
  };
}

const BRAND_AT_END = /Economy Codes\s*$/i;

/** Snippet and preview limits lifted; Google's defaults can truncate both. */
const ROBOTS_LIMITS = {
  "max-image-preview": "large",
  "max-snippet": -1,
  "max-video-preview": -1,
} as const;

/**
 * Robots directives for every public page, set here rather than in the root
 * layout: a layout-level value is rendered alongside not-found.tsx's
 * "noindex" as a second, contradictory tag.
 */
const ROBOTS_INDEX: Metadata["robots"] = {
  index: true,
  follow: true,
  ...ROBOTS_LIMITS,
};

/** For a page set to noindex in the dashboard: still followed, same limits. */
const ROBOTS_NOINDEX: Metadata["robots"] = {
  index: false,
  follow: true,
  ...ROBOTS_LIMITS,
};

export function buildMetadata({
  locale,
  title,
  description,
  alternates,
  ogImage,
  noindex,
  article,
}: BuildMetadataOptions): Metadata {
  // Only reached for a language the page exists in; x-default (Swedish) is
  // the safe canonical should a caller ever pass another one.
  const canonical = alternates[locale] ?? alternates["x-default"];
  const images = ogImage
    ? [{ url: ogImage, alt: title }]
    : [
        {
          url: getDefaultOgImageUrl(locale),
          width: ogImageSize.width,
          height: ogImageSize.height,
        },
      ];

  return {
    // The layout's template appends " | Economy Codes"; a title that already
    // ends with the brand (typed in the dashboard, or "… med Economy Codes")
    // is used as is instead of naming the brand twice.
    title: BRAND_AT_END.test(title) ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
      languages: alternates,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Economy Codes",
      locale: ogLocaleMap[locale],
      alternateLocale: Object.entries(ogLocaleMap)
        .filter(([other]) => other !== locale && other in alternates)
        .map(([, ogLocale]) => ogLocale),
      images,
      ...(article
        ? { type: "article" as const, ...article }
        : { type: "website" as const }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [images[0].url],
    },
    robots: noindex ? ROBOTS_NOINDEX : ROBOTS_INDEX,
  };
}

export const defaultMetadataBase = new URL(siteUrl);
