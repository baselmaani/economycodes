import type { StaticAppPathname } from "@/i18n/routing";
import { getPageContent, getPublishedArticles } from "@/lib/cms/content";
import { getPageDef, locationPageKey, servicePageKey } from "@/lib/cms/pages";
import { liveSoftwarePages } from "@/content/software";
import { locationPages } from "@/content/location-pages";
import { liveCityPages } from "@/content/city-pages";
import { servicesList } from "@/content/services";

/**
 * Which pages search and answer engines should be pointed at: the sitemap,
 * /llms.txt and /llms-full.txt all read this, so a page set to noindex in the
 * dashboard drops out of all three at once.
 */

/** Static pages, in sitemap order. */
export const STATIC_ROUTES = [
  "/",
  "/tjanster",
  "/redovisningsbyra",
  "/digital-marknadsforing",
  "/systemutveckling",
  "/om-hadi",
  "/kontakt",
  "/artiklar",
  "/ordlista",
  "/integritetspolicy",
  "/cookies",
  "/villkor",
] as const satisfies readonly StaticAppPathname[];

export type IndexableStaticRoute = (typeof STATIC_ROUTES)[number];

/** The CMS page behind a static route. */
export function staticPageKey(href: IndexableStaticRoute): string {
  return href === "/" ? "home" : href.slice(1);
}

/** The later of two dates, as given (YYYY-MM-DD or a full ISO time). */
export function latest(a: string, b: string | undefined): string {
  return b && Date.parse(b) > Date.parse(a) ? b : a;
}

export async function getIndexablePages() {
  // CMS page key → when its dashboard override was last saved.
  const savedAt = new Map<string, string | undefined>();

  /** Keeps the items whose CMS page isn't set to noindex. */
  async function withoutNoindex<T>(
    items: readonly T[],
    pageKey: (item: T) => string,
  ): Promise<T[]> {
    const pages = await Promise.all(
      items.map((item) => getPageContent(pageKey(item))),
    );
    items.forEach((item, i) => savedAt.set(pageKey(item), pages[i].modifiedAt));
    return items.filter((_, i) => !pages[i].seo.noindex);
  }

  const [staticRoutes, services, locations, software, articles] =
    await Promise.all([
      withoutNoindex(STATIC_ROUTES, staticPageKey),
      withoutNoindex(servicesList, (service) => servicePageKey(service.key)),
      withoutNoindex(locationPages, (page) => locationPageKey(page.locationId)),
      // Pending software pages are never listed, whatever their CMS setting.
      withoutNoindex(liveSoftwarePages(), (page) => page.cmsKey),
      getPublishedArticles().then((all) =>
        all.filter((article) => !article.seo.noindex),
      ),
    ]);
  return {
    staticRoutes: new Set<IndexableStaticRoute>(staticRoutes),
    services,
    locations,
    /** Live city pages; code-only, so no dashboard noindex to honour. */
    cities: liveCityPages(),
    software,
    articles,
    /**
     * When a page last changed: its date in code (the page def's `updated`,
     * else `codeDate`) or its last dashboard save, whichever is later.
     */
    lastModified(pageKey: string, codeDate: string): string {
      return latest(
        getPageDef(pageKey)?.updated ?? codeDate,
        savedAt.get(pageKey),
      );
    },
  };
}
