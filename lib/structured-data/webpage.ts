import type { AppLocale } from "@/i18n/routing";
import {
  WEBSITE_ID,
  orgRef,
  personRef,
  primaryImageId,
} from "@/lib/structured-data/ids";
import {
  buildImageJsonLd,
  type JsonLdImage,
} from "@/lib/structured-data/image";

/** The @id of a page's BreadcrumbList (see buildBreadcrumbJsonLd). */
export function breadcrumbId(pageUrl: string): string {
  return `${pageUrl}#breadcrumb`;
}

/** A date typed in the dashboard, if it is one search engines can read. */
export function isoDate(value: string): string | undefined {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !isNaN(Date.parse(value))
    ? value
    : undefined;
}

export type WebPageType =
  "WebPage" | "CollectionPage" | "ProfilePage" | "ContactPage";

export interface WebPageJsonLdOptions {
  type?: WebPageType;
  /** The page's canonical URL, also its @id. */
  url: string;
  name: string;
  description?: string;
  locale: AppLocale;
  /** The page shows a breadcrumb trail, so its BreadcrumbList exists. */
  breadcrumb?: boolean;
  /** @id of the node the page is about (its Service, office, person …). */
  mainEntity?: string;
  /** What the page covers part of, when that isn't its main entity. */
  about?: object;
  /** @id of a list on the page that isn't its main entity. */
  mentions?: string;
  /** The page's hero or cover image, as shown. */
  primaryImage?: JsonLdImage;
  /** When Hadi last checked the page against current rules (YYYY-MM-DD). */
  lastReviewed?: string;
  datePublished?: string;
  dateModified?: string;
}

/**
 * The page itself, tying its main entity, breadcrumb and language to the
 * site. Its @id is the canonical URL, which is what an Article's
 * mainEntityOfPage already points at.
 */
export function buildWebPageJsonLd({
  type = "WebPage",
  url,
  name,
  description,
  locale,
  breadcrumb,
  mainEntity,
  about,
  mentions,
  primaryImage,
  lastReviewed,
  datePublished,
  dateModified,
}: WebPageJsonLdOptions) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": url,
    url,
    name,
    ...(description && { description }),
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: orgRef,
    ...(breadcrumb && { breadcrumb: { "@id": breadcrumbId(url) } }),
    ...(mainEntity && { mainEntity: { "@id": mainEntity } }),
    ...(about && { about }),
    ...(mentions && { mentions: { "@id": mentions } }),
    ...(primaryImage && {
      primaryImageOfPage: buildImageJsonLd(primaryImage, primaryImageId(url)),
    }),
    ...(lastReviewed && { lastReviewed, reviewedBy: personRef }),
    ...(datePublished && { datePublished }),
    ...(dateModified && { dateModified }),
  };
}
