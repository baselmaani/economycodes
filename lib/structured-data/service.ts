import type { AppLocale } from "@/i18n/routing";
import type { Service } from "@/content/types";
import { getLocalized } from "@/lib/i18n-content";
import { toPlainText } from "@/lib/content/inline";
import {
  AREA_SERVED,
  AVAILABLE_LANGUAGES,
  orgRef,
  primaryImageId,
  serviceId,
} from "@/lib/structured-data/ids";
import { buildImageJsonLd, localizedImage } from "@/lib/structured-data/image";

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
  /** The offering it belongs to, as named in the breadcrumb. */
  category: string,
) {
  const name = getLocalized(service.name, locale);
  const image = localizedImage(service.heroImage, locale);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId(url),
    name,
    serviceType: name,
    category,
    description: getLocalized(service.summary, locale),
    url,
    mainEntityOfPage: { "@id": url },
    ...(image && { image: buildImageJsonLd(image, primaryImageId(url)) }),
    // The page's "who it's for" list.
    audience: {
      "@type": "BusinessAudience",
      audienceType: getLocalized(service.whoItsFor, locale).map(toPlainText),
    },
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
  category,
  city,
  county,
}: {
  name: string;
  description: string;
  url: string;
  category: string;
  /** As SCB writes the municipality. */
  city: string;
  county: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId(url),
    name,
    serviceType: name,
    category,
    description,
    url,
    mainEntityOfPage: { "@id": url },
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
    "@id": serviceId(url),
    name,
    serviceType,
    description,
    url,
    mainEntityOfPage: { "@id": url },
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
          "@id": serviceId(entry.url),
          name: entry.name,
          description: entry.description,
          url: entry.url,
        },
      })),
    },
  };
}
