import type { MetadataRoute } from "next";

import { routing } from "@/i18n/routing";
import {
  type PartialAlternateLinks,
  getAlternateLinks,
  getArticleAlternateLinks,
  getLocationAlternateLinks,
  getServiceAlternateLinks,
} from "@/lib/routes";
import { STATIC_ROUTES, getIndexablePages } from "@/lib/seo/indexable";

// Bumped whenever a static (non-content-dated) page's copy changes materially.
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

  const staticUrls = indexedStatic.flatMap((href) =>
    localizedEntries(getAlternateLinks(href), STATIC_LAST_MODIFIED),
  );
  const locationUrls = indexedLocations.flatMap((page) =>
    localizedEntries(getLocationAlternateLinks(page), STATIC_LAST_MODIFIED),
  );
  const serviceUrls = indexedServices.flatMap((service) =>
    localizedEntries(getServiceAlternateLinks(service), service.lastReviewed),
  );
  const articleUrls = articles.flatMap((article) =>
    localizedEntries(
      getArticleAlternateLinks(article),
      article.updatedAt ?? article.publishedAt,
    ),
  );

  const softwareUrls = indexedSoftware.flatMap((page) =>
    localizedEntries(getAlternateLinks(page.route), SOFTWARE_LAST_MODIFIED),
  );

  return [
    ...staticUrls,
    ...softwareUrls,
    ...locationUrls,
    ...serviceUrls,
    ...articleUrls,
  ];
}
