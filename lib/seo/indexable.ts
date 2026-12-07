import type { StaticAppPathname } from "@/i18n/routing";
import { getPageContent, getPublishedArticles } from "@/lib/cms/content";
import { locationPageKey, servicePageKey } from "@/lib/cms/pages";
import { liveSoftwarePages } from "@/content/software";
import { locationPages } from "@/content/location-pages";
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
  "/digital-marknadsforing",
  "/systemutveckling",
  "/om-hadi",
  "/kontakt",
  "/artiklar",
  "/integritetspolicy",
  "/cookies",
  "/villkor",
] as const satisfies readonly StaticAppPathname[];

export type IndexableStaticRoute = (typeof STATIC_ROUTES)[number];

async function isNoindex(pageKey: string): Promise<boolean> {
  return (await getPageContent(pageKey)).seo.noindex;
}

/** Keeps the items whose CMS page isn't set to noindex. */
async function withoutNoindex<T>(
  items: readonly T[],
  pageKey: (item: T) => string,
): Promise<T[]> {
  const noindex = await Promise.all(
    items.map((item) => isNoindex(pageKey(item))),
  );
  return items.filter((_, i) => !noindex[i]);
}

export async function getIndexablePages() {
  const [staticRoutes, services, locations, software, articles] =
    await Promise.all([
      withoutNoindex(STATIC_ROUTES, (href) =>
        href === "/" ? "home" : href.slice(1),
      ),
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
    software,
    articles,
  };
}
