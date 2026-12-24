import type { AppLocale } from "@/i18n/routing";
import type { PersonProfile } from "@/content/types";
import { getLocalized } from "@/lib/i18n-content";
import {
  AVAILABLE_LANGUAGES,
  PERSON_ID,
  SRF,
  orgRef,
} from "@/lib/structured-data/ids";
import { buildImageJsonLd, localizedImage } from "@/lib/structured-data/image";
import { profileUrls } from "@/lib/structured-data/profile-urls";

/** The titles are shown as "…, Economy Codes AB"; `worksFor` says that part here. */
function withoutEmployer(title: string, employer: string): string {
  return title.replace(new RegExp(`\\s*[,،]\\s*${employer}\\s*$`), "").trim();
}

/**
 * Hadi Al Maani, the one Person node of the site. It is part of the graph in
 * the root layout, so `founder`, `author` and `reviewedBy` resolve on every
 * page and the About page doesn't need a second copy. He personally holds
 * both credentials, via Srf konsulterna.
 */
export function buildPersonNode({
  person,
  locale,
  profileUrl,
  employer,
  knowsAbout,
}: {
  person: PersonProfile;
  locale: AppLocale;
  /** The About page in `locale`. */
  profileUrl: string;
  /** Legal name of the company, as it ends the visible title. */
  employer: string;
  /** The accounting services, named in `locale`. */
  knowsAbout: string[];
}) {
  const photo = localizedImage(person.photo, locale);
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: person.name,
    alternateName: person.alternateName,
    url: profileUrl,
    mainEntityOfPage: profileUrl,
    jobTitle: withoutEmployer(getLocalized(person.title, locale), employer),
    description: getLocalized(person.bio, locale),
    ...(photo && { image: buildImageJsonLd(photo) }),
    sameAs: profileUrls(
      person.socials.facebook,
      person.socials.linkedin,
      person.socials.srfListing,
    ),
    knowsLanguage: AVAILABLE_LANGUAGES,
    knowsAbout,
    worksFor: orgRef,
    hasCredential: [
      "Auktoriserad Redovisningskonsult",
      "Auktoriserad Lönekonsult",
    ].map((name) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certification",
      name,
      recognizedBy: SRF,
    })),
  };
}
