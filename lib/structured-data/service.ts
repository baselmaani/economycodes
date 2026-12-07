import type { AppLocale } from "@/i18n/routing";
import type { Service } from "@/content/types";
import { getLocalized } from "@/lib/i18n-content";
import {
  AREA_SERVED,
  AVAILABLE_LANGUAGES,
  orgRef,
} from "@/lib/structured-data/ids";

/**
 * `inLanguage` and `availableLanguage` aren't properties of Service; the
 * languages a service is offered in belong on its ServiceChannel.
 */
function serviceChannel(url: string) {
  return {
    "@type": "ServiceChannel",
    serviceUrl: url,
    availableLanguage: AVAILABLE_LANGUAGES,
  };
}

export function buildServiceJsonLd(
  service: Service,
  locale: AppLocale,
  url: string,
) {
  const name = getLocalized(service.name, locale);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType: name,
    description: getLocalized(service.summary, locale),
    url,
    availableChannel: serviceChannel(url),
    provider: orgRef,
    areaServed: AREA_SERVED,
  };
}

/**
 * The accounting service as offered to one city: provided by the
 * organization, with the city (in its county, in Sweden) as areaServed. No
 * address: the firm has no office there, and the page says so.
 */
export function buildCityServiceJsonLd({
  name,
  description,
  url,
  city,
  county,
}: {
  name: string;
  description: string;
  url: string;
  /** As SCB writes the municipality. */
  city: string;
  county: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType: name,
    description,
    url,
    availableChannel: serviceChannel(url),
    provider: orgRef,
    areaServed: {
      "@type": "City",
      name: city,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: county,
        containedInPlace: AREA_SERVED,
      },
    },
  };
}

export interface CatalogEntry {
  name: string;
  description: string;
  /** The service's own page, whose Service node has the @id `${url}#service`. */
  url: string;
}

/**
 * Service + OfferCatalog for a hub page (digital marketing, services index),
 * so search engines and AI tools can read the full offer (and each service's
 * own URL) from one page. No prices -- none are confirmed (CLIENT-TODO item 21).
 */
export function buildServiceCatalogJsonLd({
  name,
  serviceType,
  description,
  url,
  entries,
}: {
  name: string;
  serviceType: string;
  description: string;
  url: string;
  entries: CatalogEntry[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType,
    description,
    url,
    availableChannel: serviceChannel(url),
    provider: orgRef,
    areaServed: AREA_SERVED,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name,
      // Offer has no `position`; the list order is the catalog's order.
      itemListElement: entries.map((entry) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": `${entry.url}#service`,
          name: entry.name,
          description: entry.description,
          url: entry.url,
        },
      })),
    },
  };
}
