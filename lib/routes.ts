import { getPathname } from "@/i18n/navigation";
import {
  routing,
  type AppLocale,
  type StaticAppPathname,
} from "@/i18n/routing";
import { siteUrl } from "@/lib/site";
import {
  getServiceHref,
  getServiceRoute,
  getServiceSlug,
  type ServiceRoute,
} from "@/lib/service-lookup";
import { services, servicesList } from "@/content/services";
import { locationPages, type LocationPage } from "@/content/location-pages";
import { getArticleLocales, getArticleSlug } from "@/lib/article-lookup";
import { getLocationSlug } from "@/lib/location-lookup";
import type { Localized, Service } from "@/content/types";

export { getServiceHref, getArticleSlug };

/** hreflang alternates of a page that exists in every language. */
export type AlternateLinks = Record<AppLocale | "x-default", string>;

/**
 * hreflang alternates of a page that may lack a translation: Swedish and
 * x-default are always there, English and Arabic only when that page exists.
 */
export type PartialAlternateLinks = Localized<string> & { "x-default": string };

/** Absolute, locale-correct URL for a static (non-dynamic) pathname. */
export function getAbsoluteUrl(
  href: StaticAppPathname,
  locale: AppLocale,
): string {
  const pathname = getPathname({ locale, href });
  return new URL(pathname, siteUrl).toString();
}

/**
 * hreflang alternates for a static pathname, for every locale plus x-default
 * pointing at the unprefixed Swedish URL.
 */
export function getAlternateLinks(href: StaticAppPathname): AlternateLinks {
  const entries = routing.locales.map(
    (locale) => [locale, getAbsoluteUrl(href, locale)] as const,
  );
  return {
    ...Object.fromEntries(entries),
    "x-default": getAbsoluteUrl(href, routing.defaultLocale),
  } as AlternateLinks;
}

/**
 * hreflang alternates for a dynamic [slug] page, given a function that
 * resolves the slug per locale. `locales` narrows them to the languages the
 * page exists in (the default locale is always one of them).
 */
function getDynamicAlternateLinks(
  pathname: ServiceRoute | "/artiklar/[slug]" | "/redovisningsbyra/[slug]",
  slugForLocale: (locale: AppLocale) => string,
  locales: readonly AppLocale[] = routing.locales,
): AlternateLinks {
  const entries = locales.map((locale) => {
    const resolvedPathname = getPathname({
      locale,
      href: { pathname, params: { slug: slugForLocale(locale) } },
    });
    return [locale, new URL(resolvedPathname, siteUrl).toString()] as const;
  });
  const sv = entries.find(([locale]) => locale === routing.defaultLocale)!;
  return {
    ...Object.fromEntries(entries),
    "x-default": sv[1],
  } as AlternateLinks;
}

/** hreflang alternates for a service detail page, under its offering's route and keyed off its own per-locale slug. */
export function getServiceAlternateLinks(service: Service): AlternateLinks {
  return getDynamicAlternateLinks(getServiceRoute(service), (locale) =>
    getServiceSlug(locale, service),
  );
}

/**
 * hreflang alternates for an article detail page, keyed off the article's own
 * per-locale slug and limited to the languages it is translated into.
 */
export function getArticleAlternateLinks(
  article: Parameters<typeof getArticleLocales>[0],
): PartialAlternateLinks {
  return getDynamicAlternateLinks(
    "/artiklar/[slug]",
    (locale) => getArticleSlug(locale, article),
    getArticleLocales(article),
  );
}

/** hreflang alternates for an office or city page under /redovisningsbyra. */
export function getLocationAlternateLinks(
  page: Pick<LocationPage, "slug">,
): AlternateLinks {
  return getDynamicAlternateLinks("/redovisningsbyra/[slug]", (locale) =>
    getLocationSlug(locale, page),
  );
}

export { services, servicesList, locationPages };
export {
  getLocationSlug,
  resolveLocationBySlug,
  resolveLocationBySlugInAnyLocale,
  resolveCityBySlug,
  resolveCityBySlugInAnyLocale,
} from "@/lib/location-lookup";
