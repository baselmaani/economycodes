import type { AppLocale } from "@/i18n/routing";
import type {
  BusinessIdentity,
  Location,
  PersonProfile,
} from "@/content/types";
import { getLocalized } from "@/lib/i18n-content";
import { absoluteUrl, siteUrl } from "@/lib/site";
import {
  AREA_SERVED,
  AVAILABLE_LANGUAGES,
  HOME_URL,
  ORGANIZATION_ID,
  PERSON_ID,
  SRF,
  WEBSITE_ID,
  orgRef,
  personRef,
} from "@/lib/structured-data/ids";

function buildPostalAddress(location: Location) {
  return {
    "@type": "PostalAddress",
    streetAddress: location.streetAddress,
    postalCode: location.postalCode,
    addressLocality: location.city,
    addressCountry: "SE",
  };
}

/** Topics the firm is an authority on, read by search and AI answer engines. */
const KNOWS_ABOUT = [
  "Accounting in Sweden",
  "Bookkeeping",
  "Payroll",
  "VAT",
  "Tax returns",
  "Annual accounts",
  "Company formation in Sweden",
  "Fortnox",
  "Digital marketing",
  "Search engine optimization (SEO)",
  "Answer engine optimization (AEO)",
  "Generative engine optimization (GEO)",
  "Google Ads",
  "Social media advertising",
  "Website development",
];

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
    ...(areaServed && {
      areaServed: areaServed.map((name) => ({ "@type": "Place", name })),
    }),
    knowsLanguage: AVAILABLE_LANGUAGES,
    parentOrganization: orgRef,
  };
}

/**
 * The company as one Organization, with each office a `department` of type
 * AccountingService that has its own single address: the shape Google
 * expects for a business with several locations. (A LocalBusiness with two
 * addresses reads as one place in two spots.)
 *
 * Economy Codes AB is a confirmed "Srf Auktoriserad Redovisningsbyrå"
 * (authorized by Srf konsulterna, the Swedish industry organization for
 * accounting and payroll consultants) -- represented here via
 * `hasCredential`, an industry certification, not a government-issued
 * license. The org and VAT numbers appear once they are filled in on the
 * dashboard (CLIENT-TODO.md); never a guess.
 */
function buildOrganizationJsonLd(
  business: BusinessIdentity,
  locations: Location[],
  description: string,
  officeOptions: (location: Location) => OfficeJsonLdOptions = () => ({}),
) {
  const logo = absoluteUrl("/icon-512.png");
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: business.brandName,
    legalName: business.legalName,
    url: HOME_URL,
    description,
    logo: { "@type": "ImageObject", url: logo, width: 512, height: 512 },
    image: logo,
    telephone: business.phone,
    email: business.email,
    areaServed: AREA_SERVED,
    knowsLanguage: AVAILABLE_LANGUAGES,
    sameAs: [business.socials.facebook].filter(Boolean),
    knowsAbout: KNOWS_ABOUT,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: business.phone,
      email: business.email,
      areaServed: "SE",
      availableLanguage: ["Swedish", "English", "Arabic"],
    },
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

function buildWebSiteJsonLd(business: BusinessIdentity) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: HOME_URL,
    name: business.brandName,
    inLanguage: AVAILABLE_LANGUAGES,
    publisher: orgRef,
  };
}

/**
 * The consultant the organization's `employee` and every article's `author`
 * point at. A short node on every page so those references always resolve;
 * the About page adds the full profile (bio, photo, credentials) under the
 * same @id.
 */
function buildEmployeeJsonLd(
  person: PersonProfile,
  locale: AppLocale,
  profileUrl: string,
) {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: person.name,
    jobTitle: getLocalized(person.title, locale),
    url: profileUrl,
    worksFor: orgRef,
  };
}

/** Site-wide @graph (organization + website + consultant), emitted once from the root layout. */
export function buildSiteGraphJsonLd({
  business,
  locations,
  description,
  person,
  locale,
  profileUrl,
  officeOptions,
}: {
  business: BusinessIdentity;
  locations: Location[];
  description: string;
  person: PersonProfile;
  locale: AppLocale;
  /** The About page in `locale`. */
  profileUrl: string;
  officeOptions?: (location: Location) => OfficeJsonLdOptions;
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationJsonLd(business, locations, description, officeOptions),
      buildWebSiteJsonLd(business),
      buildEmployeeJsonLd(person, locale, profileUrl),
    ],
  };
}
