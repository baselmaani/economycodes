import type { MetadataRoute } from "next";

import { routing } from "@/i18n/routing";
import {
  type PartialAlternateLinks,
  getAlternateLinks,
  getArticleAlternateLinks,
  getLocationAlternateLinks,
  getServiceAlternateLinks,
} from "@/lib/routes";
import { locationPageKey, servicePageKey } from "@/lib/cms/pages";
import {
  STATIC_ROUTES,
  getIndexablePages,
  staticPageKey,
} from "@/lib/seo/indexable";

// Regenerated hourly, like llms.txt, so articles published from the dashboard
// are listed without a rebuild.
export const revalidate = 3600;

// The code date of a static page or office without its own `updated` date.
// Each entry shows the later of its code date and its last dashboard save.
const STATIC_LAST_MODIFIED = "2026-12-06";

// The /bokforingsprogram section; bump when its copy or screenshots change.
const SOFTWARE_LAST_MODIFIED = "2026-11-12";

/**
 * One <url> per locale, each carrying the full hreflang set. Google wants every
 * language version listed as its own <loc>, not only as an alternate of the
 * Swedish URL. A language the page isn't translated into gets no entry.
 */
function localizedEntries(
  alternates: PartialAlternateLinks,
  lastModified: string,
): MetadataRoute.Sitemap {
  return routing.locales.flatMap((locale) => {
    const url = alternates[locale];
    return url
      ? [{ url, alternates: { languages: alternates }, lastModified }]
      : [];
  });
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const indexable = await getIndexablePages();
  const indexedStatic = STATIC_ROUTES.filter((href) =>
    indexable.staticRoutes.has(href),
  );
  const indexedLocations = indexable.locations;
  const indexedServices = indexable.services;
  const indexedSoftware = indexable.software;
  const articles = indexable.articles;

  const { lastModified } = indexable;

  const staticUrls = indexedStatic.flatMap((href) =>
    localizedEntries(
      getAlternateLinks(href),
      lastModified(staticPageKey(href), STATIC_LAST_MODIFIED),
    ),
  );
  const locationUrls = indexedLocations.flatMap((page) =>
    localizedEntries(
      getLocationAlternateLinks(page),
      lastModified(locationPageKey(page.locationId), STATIC_LAST_MODIFIED),
    ),
  );
  const serviceUrls = indexedServices.flatMap((service) =>
    localizedEntries(
      getServiceAlternateLinks(service),
      lastModified(servicePageKey(service.key), service.lastReviewed),
    ),
  );
  const articleUrls = articles.flatMap((article) =>
    localizedEntries(
      getArticleAlternateLinks(article),
      article.updatedAt ?? article.publishedAt,
    ),
  );

  const cityUrls = indexable.cities.flatMap((page) =>
    localizedEntries(getLocationAlternateLinks(page), page.lastReviewed),
  );

  const softwareUrls = indexedSoftware.flatMap((page) =>
    localizedEntries(
      getAlternateLinks(page.route),
      lastModified(page.cmsKey, SOFTWARE_LAST_MODIFIED),
    ),
  );

  return [
    ...staticUrls,
    ...softwareUrls,
    ...locationUrls,
    ...cityUrls,
    ...serviceUrls,
    ...articleUrls,
  ];
}
