import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";

/**
 * Stable JSON-LD node identifiers. Every page references the same
 * organization/person/website nodes by @id, so search engines and AI answer
 * engines merge them into one entity graph instead of seeing unrelated blobs.
 * Locale-independent on purpose: it's one company and one person in every
 * language.
 */
export const ORGANIZATION_ID = `${siteUrl}/#organization`;
export const WEBSITE_ID = `${siteUrl}/#website`;
export const PERSON_ID = `${siteUrl}/#hadi`;
export const LOGO_ID = `${siteUrl}/#logo`;
/** One product, however many feature pages describe it. */
export const SOFTWARE_ID = `${siteUrl}/#software`;

/** Page-level nodes: the page's canonical URL plus a fixed fragment. */
export const faqId = (pageUrl: string) => `${pageUrl}#faq`;
export const itemListId = (pageUrl: string) => `${pageUrl}#list`;
export const primaryImageId = (pageUrl: string) => `${pageUrl}#primaryimage`;
export const serviceId = (pageUrl: string) => `${pageUrl}#service`;
export const articleId = (pageUrl: string) => `${pageUrl}#article`;

export const orgRef = { "@id": ORGANIZATION_ID } as const;
export const personRef = { "@id": PERSON_ID } as const;

/** The home page's canonical URL (with its trailing slash), used as the site's `url`. */
export const HOME_URL = `${siteUrl}/`;

export const AVAILABLE_LANGUAGES: string[] = [...routing.locales];
export const AREA_SERVED = { "@type": "Country", name: "Sweden" } as const;

/** Srf konsulterna, the body behind the firm's and Hadi's authorizations. */
export const SRF = {
  "@type": "Organization",
  name: "Srf konsulterna",
  url: "https://www.srfkonsulterna.se/",
} as const;
