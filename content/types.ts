export type Locale = "sv" | "en" | "ar";

/**
 * `sv` is always required; `en`/`ar` are added in phase 3. A field simply
 * being absent (not an empty string) is how "not yet translated" is
 * represented, so callers must fall back to `sv` explicitly -- see
 * `getLocalized()` in lib/i18n-content.ts.
 */
export type Localized<T> = { sv: T } & Partial<Record<"en" | "ar", T>>;

/** An official source (authority page) backing a page's tax, legal or filing statements. */
export interface SourceLink {
  /** Publisher and page name as shown to readers, e.g. "Skatteverket: Moms". */
  label: string;
  url: string;
}

export interface MediaRef {
  src: string;
  width: number;
  height: number;
  alt: Localized<string>;
}

export interface BusinessIdentity {
  legalName: string;
  brandName: string;
  /** Undefined until the client confirms it -- see CLIENT-TODO.md item 1. */
  orgNumber?: string;
  /** Undefined until the client confirms it -- see CLIENT-TODO.md item 2. */
  vatNumber?: string;
  /** Undefined until the client confirms it -- see CLIENT-TODO.md item 3. */
  legalEntityType?: string;
  phone: string;
  phoneHref: string;
  email: string;
  /** Only set once the client confirms the number is WhatsApp-enabled (CLIENT-TODO item 10). */
  whatsappHref?: string;
  /** The office at the company's registered address (Location.id). */
  registeredOfficeId: string;
  /** Profile links; the optional ones are unset until filled in on the dashboard. */
  socials: {
    facebook: string;
    linkedin?: string;
    /** The firm's entry in Srf konsulterna's register. */
    srfListing?: string;
    hadiFacebook: string;
    hadiLinkedin?: string;
    /** Hadi's own entry in the register. */
    hadiSrfListing?: string;
  };
}

/** What client components need to render call/WhatsApp buttons. */
export type ContactLinks = Pick<BusinessIdentity, "phoneHref" | "whatsappHref">;

export interface Location {
  id: string;
  name: Localized<string>;
  streetAddress: string;
  postalCode: string;
  city: string;
  country: string;
  mapsHref: string;
  /** Building-level coordinates (OpenStreetMap geocode of streetAddress), for local-search structured data. */
  geo?: { latitude: number; longitude: number };
  /** Undefined until the client confirms opening hours -- CLIENT-TODO item 11. */
  openingHours?: Localized<string>;
  /** The same hours in machine-readable form: "Mo-Fr 09:00-17:00; Sa 10:00-14:00". */
  openingHoursSpec?: string;
  /** This office's Google Business Profile. */
  googleProfile?: string;
  /** Undefined until the client confirms this office takes walk-in customers -- CLIENT-TODO item 2 (offices). */
  isCustomerFacing?: boolean;
}

export interface PersonProfile {
  id: "hadi-al-maani";
  name: string;
  /** The name in Arabic script, as written on the Arabic pages. */
  alternateName?: string;
  title: Localized<string>;
  bio: Localized<string>;
  /** Picked in the dashboard (About page); unset until one is chosen. */
  photo?: MediaRef;
  /** Portrait for the larger Hero display; unset until one is chosen. */
  heroPhoto?: MediaRef;
  socials: {
    facebook: string;
    linkedin?: string;
    srfListing?: string;
  };
}

/**
 * Body text. Paragraphs, list items, table cells and disclaimers may hold
 * inline links, `[label](service:bookkeeping)` (lib/content/inline.ts).
 */
export type ContentBlock =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "disclaimer"; text: string }
  | {
      type: "table";
      /** Says what the table shows; read out first by screen readers. */
      caption?: string;
      head: string[];
      /** Each row has as many cells as `head`; the first cell names the row. */
      rows: string[][];
    };

export interface ServiceFaqRef {
  id: string;
}

export interface Service {
  key: string;
  order: number;
  slug: Localized<string>;
  name: Localized<string>;
  /** 40-70 word direct summary shown near the top of the page. */
  summary: Localized<string>;
  /** 8-15 word one-liner shown on service cards only. */
  teaser: Localized<string>;
  whoItsFor: Localized<string[]>;
  whatsIncluded: Localized<string[]>;
  process: Localized<string[]>;
  whatToPrepare: Localized<string[]>;
  body: Localized<ContentBlock[]>;
  faqIds: string[];
  heroImage?: MediaRef;
  lastReviewed: string;
  /**
   * Official pages behind the page's rules, rates and deadlines, listed
   * under the body. Kept in code with the facts they back.
   */
  sources?: SourceLink[];
}

export interface Faq {
  id: string;
  question: Localized<string>;
  answer: Localized<string>;
  /**
   * "digital" = shown on the /digital-marknadsforing hub only. Location FAQs
   * live in content/location-pages.ts, not in content/faqs.ts.
   */
  scope: "global" | "digital" | { serviceKey: string } | { locationId: string };
}

export interface NavLink {
  routeKey: string;
  label: Localized<string>;
  children?: NavLink[];
}
