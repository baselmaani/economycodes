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
