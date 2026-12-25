import { localePathPrefix, routing, type AppLocale } from "@/i18n/routing";
import { SERVICE_ROUTES } from "@/config/service-redirects";
import { getServiceOffering } from "@/content/service-groups";
import { getBoknovaUrl, isBoknovaPage } from "@/content/boknova";
import { locationPages } from "@/content/location-pages";
import { cityPages, visibleCityPages } from "@/content/city-pages";
import { getGlossaryTerm } from "@/content/glossary";
import { servicesList } from "@/content/services";
import type { Localized } from "@/content/types";
import { CONTACT_FORM_ID } from "@/lib/contact-form-id";
import { getLocationSlug } from "@/lib/location-lookup";

/** What resolving a link needs besides the code: the published articles. */
export interface LinkContext {
  locale: AppLocale;
  /** Published articles; without them article links render as plain text. */
  articles?: readonly { id: string; slug: Partial<Localized<string>> }[];
}

type StaticRoute = {
  [K in keyof typeof routing.pathnames]: K extends `${string}[${string}`
    ? never
    : K;
}[keyof typeof routing.pathnames];

function isStaticRoute(route: string): route is StaticRoute {
  return route in routing.pathnames && !route.includes("[");
}

/**
 * A route's path in `locale`, from the routing table alone, so this module
 * also loads where next-intl's navigation can't (the schemas, tests).
 */
function pathFor(
  locale: AppLocale,
  route: keyof typeof routing.pathnames,
  slug?: string,
): string {
  const entry = routing.pathnames[route];
  const local = typeof entry === "string" ? entry : entry[locale];
  const filled = slug === undefined ? local : local.replace("[slug]", slug);
  return `${localePathPrefix(locale)}${filled === "/" ? "" : filled}` || "/";
}

function split(target: string): [scheme: string, value: string] {
  const colon = target.indexOf(":");
  return colon === -1
    ? [target, ""]
    : [target.slice(0, colon), target.slice(colon + 1)];
}

/**
 * The href for a link target (see lib/content/inline.ts) in `locale`, or
 * null when it points nowhere: an unknown key, or an article not published
 * in that language. Paths are site-relative.
 */
export function resolveLink(
  target: string,
  { locale, articles }: LinkContext,
): string | null {
  if (/^https?:\/\//.test(target)) return target;
  const [scheme, value] = split(target);
  switch (scheme) {
    case "service": {
      const service = servicesList.find((s) => s.key === value);
      if (!service) return null;
      return pathFor(
        locale,
        SERVICE_ROUTES[getServiceOffering(service.key)],
        service.slug[locale] ?? service.slug.sv,
      );
    }
    case "page":
      return isStaticRoute(value) ? pathFor(locale, value) : null;
    case "office": {
      const page = locationPages.find((p) => p.locationId === value);
      if (!page) return null;
      return pathFor(
        locale,
        "/redovisningsbyra/[slug]",
        getLocationSlug(locale, page),
      );
    }
    case "city": {
      // A pending city page renders its link text only.
      const page = visibleCityPages().find((p) => p.id === value);
      if (!page) return null;
      return pathFor(
        locale,
        "/redovisningsbyra/[slug]",
        getLocationSlug(locale, page),
      );
    }
    case "term":
      return getGlossaryTerm(value)
        ? `${pathFor(locale, "/ordlista")}#${value}`
        : null;
    case "article": {
      const slug = articles?.find((a) => a.id === value)?.slug[locale];
      return slug ? pathFor(locale, "/artiklar/[slug]", slug) : null;
    }
    case "boknova":
      return isBoknovaPage(value) ? getBoknovaUrl(value, locale) : null;
    case "contact": {
      // Same link as lib/contact-links.ts getContactHref.
      const query = value ? `?${new URLSearchParams({ amne: value })}` : "";
      return `${pathFor(locale, "/kontakt")}${query}#${CONTACT_FORM_ID}`;
    }
    default:
      return null;
  }
}

/**
 * Why a target can never resolve, or null if it can. Articles are checked
 * by shape only: whether one is published is known at render time.
 */
export function linkTargetProblem(target: string): string | null {
  if (/^https?:\/\/\S+$/.test(target)) return null;
  const [scheme, value] = split(target);
  switch (scheme) {
    case "service":
      return servicesList.some((s) => s.key === value)
        ? null
        : `No service with the key "${value}"`;
    case "page":
      return isStaticRoute(value) ? null : `No page with the route "${value}"`;
    case "office":
      return locationPages.some((p) => p.locationId === value)
        ? null
        : `No office with the id "${value}"`;
    case "city":
      return cityPages.some((p) => p.id === value)
        ? null
        : `No city page with the id "${value}"`;
    case "term":
      return getGlossaryTerm(value)
        ? null
        : `No glossary term with the id "${value}"`;
    case "article":
      return value ? null : "An article link needs the article's id";
    case "boknova":
      return isBoknovaPage(value)
        ? null
        : `No page on boknova.se with the key "${value}"`;
    case "contact":
      return null;
    default:
      return `Unknown link "${target}": use service:, page:, office:, city:, term:, article:, boknova:, contact or https://`;
  }
}
