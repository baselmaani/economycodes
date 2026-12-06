import { routing, type AppLocale } from "@/i18n/routing";
import { locationPages, type LocationPage } from "@/content/location-pages";
import { getLocalized } from "@/lib/i18n-content";
import { decodeSlug } from "@/lib/slug";

/**
 * Pure office-page slug lookup, free of next-intl navigation imports so it
 * can be unit tested under Vitest (see lib/service-lookup.ts).
 */

export function getLocationSlug(locale: AppLocale, page: LocationPage): string {
  return getLocalized(page.slug, locale);
}

/** Office landing page for a (possibly percent-encoded) slug in a locale. */
export function resolveLocationBySlug(
  locale: AppLocale,
  slugParam: string,
): LocationPage | undefined {
  const decoded = decodeSlug(slugParam);
  return locationPages.find(
    (page) => getLocationSlug(locale, page) === decoded,
  );
}

/**
 * Office landing page whose slug in any locale matches the URL param, so a
 * slug from another language can be redirected to the right translation.
 */
export function resolveLocationBySlugInAnyLocale(
  slugParam: string,
): LocationPage | undefined {
  const decoded = decodeSlug(slugParam);
  return locationPages.find((page) =>
    routing.locales.some((locale) => getLocationSlug(locale, page) === decoded),
  );
}
