import type { ContentBlock, Faq, Localized, SourceLink } from "./types";
import { goteborg } from "./cities/goteborg";
import { boras } from "./cities/boras";
import { alingsas } from "./cities/alingsas";
import { vanersborg } from "./cities/vanersborg";
import { uddevalla } from "./cities/uddevalla";
import { amal } from "./cities/amal";
import { stockholm } from "./cities/stockholm";
import { uppsala } from "./cities/uppsala";
import { sodertalje } from "./cities/sodertalje";
import { malmo } from "./cities/malmo";
import { helsingborg } from "./cities/helsingborg";
import { jonkoping } from "./cities/jonkoping";
import { orebro } from "./cities/orebro";
import { vasteras } from "./cities/vasteras";
import { eskilstuna } from "./cities/eskilstuna";
import { norrkoping } from "./cities/norrkoping";
import { linkoping } from "./cities/linkoping";
import { karlstad } from "./cities/karlstad";

/**
 * Accounting pages for cities without an office ("redovisningsbyrå
 * Göteborg"), served at /redovisningsbyra/<slug> beside the two office
 * pages. Each is written for its city: local authorities and business
 * support, facts with a source, and FAQs of its own (tests/unit/
 * city-pages.test.ts checks length, sources and overlap between cities).
 *
 * A city page claims no address there: its structured data is a Service
 * with the city as areaServed, provided by the organization, and the page
 * says which office is nearest. Pages start as "pending" (404, out of the
 * sitemap and the hub) until someone with local knowledge has read them;
 * CITY_PREVIEW=1 renders pending pages, noindexed, for that review.
 * One file per city in content/cities/.
 */

export interface LocalContact {
  /** As the organization writes it, e.g. "Skatteverket, servicekontor Borås". */
  name: string;
  /** What a business owner goes there for. */
  role: Localized<string>;
  url: string;
}

export interface LocalFact {
  text: Localized<string>;
  source: SourceLink;
}

export interface CityPage {
  /** Lowercase ASCII, e.g. "goteborg". */
  id: string;
  /** SCB code (content/municipalities.ts). */
  municipalityCode: string;
  status: "live" | "pending";
  /** The office a client from this city would visit, by location id. */
  nearestOfficeId: string;
  slug: Localized<string>;
  cityName: Localized<string>;
  /** <title> without the " | Economy Codes" suffix; <= 44 characters. */
  metaTitle: Localized<string>;
  /** 70-160 characters. */
  metaDescription: Localized<string>;
  title: Localized<string>;
  /** Answer-first paragraph, 40-70 words. */
  intro: Localized<string>;
  localContacts: LocalContact[];
  localFacts: LocalFact[];
  body: Localized<ContentBlock[]>;
  /**
   * Ids "faq-city-<id>-<topic>"; never reused from content/faqs.ts. Shown
   * only on this page, so they carry no scope.
   */
  faqs: Omit<Faq, "scope">[];
  /** When the local facts were last checked (YYYY-MM-DD). */
  lastReviewed: string;
}

/** First batch (2026-12-07) and second batch (2026-12-08), all pending review. */
export const cityPages: CityPage[] = [
  goteborg,
  boras,
  alingsas,
  vanersborg,
  uddevalla,
  amal,
  stockholm,
  uppsala,
  sodertalje,
  malmo,
  helsingborg,
  jonkoping,
  orebro,
  vasteras,
  eskilstuna,
  norrkoping,
  linkoping,
  karlstad,
];

/** Preview builds (CITY_PREVIEW=1) also render pending city pages, noindexed. */
export function isCityPreview(): boolean {
  return process.env.CITY_PREVIEW === "1";
}

/** Pages anyone can open in this build. */
export function visibleCityPages(): CityPage[] {
  return cityPages.filter((page) => page.status === "live" || isCityPreview());
}

/** Live pages: the hub, sitemap and llms.txt list only these. */
export function liveCityPages(): CityPage[] {
  return cityPages.filter((page) => page.status === "live");
}
