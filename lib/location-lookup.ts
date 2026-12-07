import { routing, type AppLocale } from "@/i18n/routing";
import { locationPages, type LocationPage } from "@/content/location-pages";
import { visibleCityPages, type CityPage } from "@/content/city-pages";
import type { Localized } from "@/content/types";
import { getLocalized } from "@/lib/i18n-content";
import { decodeSlug } from "@/lib/slug";

/**
 * Pure office-page slug lookup, free of next-intl navigation imports so it
 * can be unit tested under Vitest (see lib/service-lookup.ts).
 */

/** Slug of an office or city page under /redovisningsbyra in a locale. */
export function getLocationSlug(
  locale: AppLocale,
  page: { slug: Localized<string> },
): string {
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

/**
 * City page (live, or pending in a preview build) for a slug in a locale.
 * Office slugs win: a city never shares a slug with an office (tested).
 */
export function resolveCityBySlug(
  locale: AppLocale,
  slugParam: string,
): CityPage | undefined {
  const decoded = decodeSlug(slugParam);
  return visibleCityPages().find(
    (page) => getLocationSlug(locale, page) === decoded,
  );
}

/** City page whose slug in any locale matches, for cross-language redirects. */
export function resolveCityBySlugInAnyLocale(
  slugParam: string,
): CityPage | undefined {
  const decoded = decodeSlug(slugParam);
  return visibleCityPages().find((page) =>
    routing.locales.some((locale) => getLocationSlug(locale, page) === decoded),
  );
}
