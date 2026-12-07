/**
 * Google Tag Manager + GA4 wiring. The production container is built in;
 * NEXT_PUBLIC_GTM_ID overrides it, and setting it to "" turns tracking off
 * (e.g. local dev). GTM is only requested once the visitor has accepted
 * analytics; until then nothing is sent to Google. GTM itself decides which
 * events reach GA4 -- see README "Analytics".
 */

const DEFAULT_GTM_ID = "GTM-P4CWFGX8";

const rawGtmId = (process.env.NEXT_PUBLIC_GTM_ID ?? DEFAULT_GTM_ID).trim();

/** The container ID, or undefined when unset or malformed. */
export const GTM_ID =
  rawGtmId && /^GTM-[A-Z0-9]+$/.test(rawGtmId) ? rawGtmId : undefined;

/** localStorage key holding the visitor's analytics choice. */
export const CONSENT_STORAGE_KEY = "ec-consent";

/** Window event that reopens the consent banner (Footer "Cookie settings"). */
export const OPEN_CONSENT_EVENT = "ec:open-consent";

export type ConsentChoice = "granted" | "denied";

export type ContactChannel = "phone" | "whatsapp" | "email";

/** Which contact channel a link opens, or null for any other link. */
export function classifyContactHref(href: string): ContactChannel | null {
  const value = href.trim().toLowerCase();
  if (value.startsWith("tel:")) return "phone";
  if (value.startsWith("mailto:")) return "email";
  if (value.startsWith("whatsapp:")) return "whatsapp";
  try {
    const { hostname } = new URL(value);
    if (
      hostname === "wa.me" ||
      hostname === "api.whatsapp.com" ||
      hostname === "web.whatsapp.com" ||
      hostname === "chat.whatsapp.com"
    ) {
      return "whatsapp";
    }
  } catch {
    // Relative or malformed URL: not a contact link.
  }
  return null;
}

/** dataLayer event names, one per channel, as configured in GTM. */
export const contactEventNames: Record<ContactChannel, string> = {
  phone: "phone_click",
  whatsapp: "whatsapp_click",
  email: "email_click",
};

export function readConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function storeConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Private mode or blocked storage: the choice lasts for this page view.
  }
}

function dataLayer(): unknown[] {
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

/** gtag() must push the `arguments` object itself: GTM ignores consent
 *  commands pushed as a plain array. */
const gtag: Gtag = function () {
  // eslint-disable-next-line prefer-rest-params
  dataLayer().push(arguments);
};

const GTM_SRC = "https://www.googletagmanager.com/gtm.js";

function isGtmLoaded(): boolean {
  return document.querySelector(`script[src^="${GTM_SRC}"]`) !== null;
}

/**
 * Requests gtm.js, with Consent Mode v2 set first: analytics granted (this
 * only runs after "Accept"), ads always denied. The Google tag in the
 * container sends the page_view for the page the visitor is on.
 */
export function loadGtm(id: string | undefined = GTM_ID) {
  if (typeof window === "undefined" || !id || isGtmLoaded()) return;
  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("consent", "update", { analytics_storage: "granted" });
  dataLayer().push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `${GTM_SRC}?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

/** For a visitor who accepted analytics on an earlier visit. */
export function loadGtmIfGranted() {
  if (typeof window !== "undefined" && readConsent() === "granted") loadGtm();
}

/** GA4's cookies (_ga, _ga_<id>), on every domain level they may be set on. */
function clearAnalyticsCookies() {
  const names = document.cookie
    .split(";")
    .map((pair) => pair.split("=")[0].trim())
    .filter((name) => name === "_ga" || name.startsWith("_ga_"));
  const parts = window.location.hostname.split(".");
  const domains = [""];
  for (let i = 0; i < parts.length - 1; i++) {
    domains.push(`;domain=.${parts.slice(i).join(".")}`);
  }
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${domain}`;
    }
  }
}

/**
 * Acts on a choice made in the banner. "Accept" loads GTM (or, if it is
 * already running, grants analytics again); "Decline" after an earlier
 * accept denies analytics in the running container and deletes GA's
 * cookies.
 */
export function applyConsent(choice: ConsentChoice) {
  if (typeof window === "undefined") return;
  const loaded = isGtmLoaded();
  if (choice === "granted" && !loaded) {
    loadGtm();
  } else if (loaded) {
    gtag("consent", "update", { analytics_storage: choice });
  }
  if (loaded || choice === "granted") {
    dataLayer().push({ event: "consent_update", analytics_consent: choice });
  }
  if (choice === "denied") clearAnalyticsCookies();
}

/**
 * Push an event to GTM's dataLayer, only with analytics consent: an event
 * queued before "Accept" would otherwise be sent once GTM loads.
 */
export function pushDataLayer(
  event: string,
  params: Record<string, unknown> = {},
) {
  if (typeof window === "undefined" || readConsent() !== "granted") return;
  dataLayer().push({ event, ...params });
}
