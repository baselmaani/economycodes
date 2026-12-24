import type { AppLocale } from "@/i18n/routing";
import type {
  BusinessIdentity,
  Location,
  PersonProfile,
} from "@/content/types";
import { counties } from "@/content/municipalities";
import { absoluteUrl, siteUrl } from "@/lib/site";
import {
  AREA_SERVED,
  AVAILABLE_LANGUAGES,
  HOME_URL,
  LOGO_ID,
  ORGANIZATION_ID,
  SRF,
  WEBSITE_ID,
  orgRef,
  personRef,
  serviceId,
} from "@/lib/structured-data/ids";
import { buildImageJsonLd } from "@/lib/structured-data/image";
import { parseOpeningHours } from "@/lib/structured-data/opening-hours";
import { buildPersonNode } from "@/lib/structured-data/person";
import { profileUrls } from "@/lib/structured-data/profile-urls";

/** The county (län) of a town that names its own municipality, as both offices do. */
function countyOf(city: string): string | undefined {
  return counties.find((county) =>
    county.municipalities.some((municipality) => municipality.name === city),
  )?.name.sv;
}

function buildPostalAddress(location: Location) {
  const region = countyOf(location.city);
  return {
    "@type": "PostalAddress",
    streetAddress: location.streetAddress,
    postalCode: location.postalCode,
    addressLocality: location.city,
    ...(region && { addressRegion: region }),
    addressCountry: "SE",
  };
}

export interface OfficeJsonLdOptions {
  /** The office's landing page, when it has one. */
  url?: string;
  /** Towns served from this office. */
  areaServed?: string[];
  /** The office page's intro, in the page's language. */
  description?: string;
}

/** The @id of an office's AccountingService node. */
export function officeId(locationId: string): string {
  return `${siteUrl}/#office-${locationId}`;
}

/**
 * One office as its own AccountingService node. The same @id is used for the
 * organization's `department` list and the office landing page, so both
 * describe one entity.
 */
export function buildOfficeJsonLd(
  business: BusinessIdentity,
  location: Location,
  { url, areaServed, description }: OfficeJsonLdOptions = {},
) {
  // Only for an office whose written hours are filled in as well.
  const hours =
    location.openingHours && parseOpeningHours(location.openingHoursSpec);
  return {
    "@type": "AccountingService",
    "@id": officeId(location.id),
    name: `${business.brandName}, ${location.city}`,
    ...(url && { url }),
    ...(description && { description }),
    image: absoluteUrl("/icon-512.png"),
    telephone: business.phone,
    email: business.email,
    address: buildPostalAddress(location),
    ...(location.geo && {
      geo: { "@type": "GeoCoordinates", ...location.geo },
    }),
    hasMap: location.mapsHref,
    ...(hours && { openingHoursSpecification: hours }),
    sameAs: profileUrls(location.googleProfile),
    ...(areaServed && {
      areaServed: areaServed.map((name) => ({ "@type": "Place", name })),
    }),
    knowsLanguage: AVAILABLE_LANGUAGES,
    parentOrganization: orgRef,
  };
}

export interface OfferingEntry {
  /** As in the navigation; also the hub Service's serviceType. */
  label: string;
  /** The offering's hub page. */
  url: string;
}

/**
 * The company as one Organization, with each office a `department` of type
 * AccountingService that has its own single address: the shape Google
 * expects for a business with several locations. (A LocalBusiness with two
 * addresses reads as one place in two spots.) Its own `address` is the
 * registered office; as an Organization that doesn't make it a second place.
 *
 * Economy Codes AB is a confirmed "Srf Auktoriserad Redovisningsbyrå"
 * (authorized by Srf konsulterna, the Swedish industry organization for
 * accounting and payroll consultants) -- represented here via
 * `hasCredential`, an industry certification, not a government-issued
 * license. The org and VAT numbers appear once they are filled in on the
 * dashboard (CLIENT-TODO.md); never a guess.
 */
function buildOrganizationJsonLd({
  business,
  locations,
  description,
  knowsAbout,
  offerings,
  officeOptions = () => ({}),
}: Pick<
  SiteGraphOptions,
  | "business"
  | "locations"
  | "description"
  | "knowsAbout"
  | "offerings"
  | "officeOptions"
>) {
  const registeredOffice = locations.find(
    (location) => location.id === business.registeredOfficeId,
  );
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: business.brandName,
    legalName: business.legalName,
    alternateName: business.legalName,
    url: HOME_URL,
    description,
    logo: buildImageJsonLd(
      {
        src: "/icon-512.png",
        width: 512,
        height: 512,
        alt: business.brandName,
      },
      LOGO_ID,
    ),
    image: { "@id": LOGO_ID },
    telephone: business.phone,
    email: business.email,
    ...(registeredOffice && { address: buildPostalAddress(registeredOffice) }),
    areaServed: AREA_SERVED,
    knowsLanguage: AVAILABLE_LANGUAGES,
    sameAs: profileUrls(
      business.socials.facebook,
      business.socials.linkedin,
      business.socials.srfListing,
    ),
    knowsAbout,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: business.brandName,
      // The hub's own Service node carries its headline as `name`, so the
      // offering's name sits on the Offer here.
      itemListElement: offerings.map(({ label, url }) => ({
        "@type": "Offer",
        name: label,
        itemOffered: {
          "@type": "Service",
          "@id": serviceId(url),
          serviceType: label,
          url,
        },
      })),
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: business.phone,
      email: business.email,
      areaServed: "SE",
      availableLanguage: ["Swedish", "English", "Arabic"],
    },
    founder: personRef,
    employee: personRef,
    ...(business.orgNumber && {
      taxID: business.orgNumber,
      identifier: {
        "@type": "PropertyValue",
        propertyID: "Organisationsnummer",
        value: business.orgNumber,
      },
    }),
    ...(business.vatNumber && { vatID: business.vatNumber }),
    department: locations.map((location) =>
      buildOfficeJsonLd(business, location, officeOptions(location)),
    ),
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certification",
      name: "Srf Auktoriserad Redovisningsbyrå",
      recognizedBy: SRF,
    },
  };
}

function buildWebSiteJsonLd(business: BusinessIdentity, description: string) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: HOME_URL,
    name: business.brandName,
    description,
    inLanguage: AVAILABLE_LANGUAGES,
    publisher: orgRef,
  };
}

export interface SiteGraphOptions {
  business: BusinessIdentity;
  locations: Location[];
  description: string;
  person: PersonProfile;
  locale: AppLocale;
  /** The About page in `locale`. */
  profileUrl: string;
  /** Every service the site has a page for, named in `locale`. */
  knowsAbout: string[];
  /** The accounting services among them: what Hadi is authorized in. */
  personKnowsAbout: string[];
  /** The service offerings (hub pages), in `locale`. */
  offerings: OfferingEntry[];
  officeOptions?: (location: Location) => OfficeJsonLdOptions;
}

/** Site-wide @graph (organization + website + consultant), emitted once from the root layout. */
export function buildSiteGraphJsonLd(options: SiteGraphOptions) {
  const { business, person, locale, profileUrl, description } = options;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationJsonLd(options),
      buildWebSiteJsonLd(business, description),
      buildPersonNode({
        person,
        locale,
        profileUrl,
        employer: business.legalName,
        knowsAbout: options.personKnowsAbout,
      }),
    ],
  };
}
