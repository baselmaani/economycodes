import type { AppLocale } from "@/i18n/routing";
import { WEBSITE_ID, orgRef, personRef } from "@/lib/structured-data/ids";

/** The @id of a page's BreadcrumbList (see buildBreadcrumbJsonLd). */
export function breadcrumbId(pageUrl: string): string {
  return `${pageUrl}#breadcrumb`;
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
    ...(lastReviewed && { lastReviewed, reviewedBy: personRef }),
    ...(datePublished && { datePublished }),
    ...(dateModified && { dateModified }),
  };
}
