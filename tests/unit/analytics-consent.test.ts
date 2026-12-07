// @vitest-environment jsdom
// @vitest-environment-options {"url": "https://www.economycodes.com/kontakt"}
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type Analytics = typeof import("@/lib/analytics");

/** dataLayer entries, with gtag's `arguments` objects as plain arrays. */
function entries(): unknown[] {
  return (window.dataLayer ?? []).map((entry) =>
    Object.prototype.toString.call(entry) === "[object Arguments]"
      ? Array.from(entry as ArrayLike<unknown>)
      : entry,
  );
}

function gtmScripts(): HTMLScriptElement[] {
  return [
    ...document.querySelectorAll<HTMLScriptElement>(
      'script[src^="https://www.googletagmanager.com/gtm.js"]',
    ),
  ];
}

let analytics: Analytics;

beforeEach(async () => {
  vi.stubEnv("NEXT_PUBLIC_GTM_ID", "GTM-TEST1");
  vi.resetModules();
  analytics = await import("@/lib/analytics");
  delete window.dataLayer;
  window.localStorage.clear();
  document.head.innerHTML = "";
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("before consent", () => {
  it("sends nothing and requests nothing from Google", () => {
    analytics.pushDataLayer("phone_click", { link_location: "hero" });
    expect(window.dataLayer ?? []).toEqual([]);
    expect(gtmScripts()).toHaveLength(0);
  });

  it("a returning visitor who declined gets no GTM either", () => {
    analytics.storeConsent("denied");
    analytics.loadGtmIfGranted();
    expect(gtmScripts()).toHaveLength(0);
  });
});

describe("accepting", () => {
  it("sets consent before gtm.js and loads the container once", () => {
    analytics.storeConsent("granted");
    analytics.applyConsent("granted");
    analytics.loadGtm();

    const [defaults, update, start, consentEvent] = entries();
    expect(defaults).toEqual([
      "consent",
      "default",
      {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      },
    ]);
    expect(update).toEqual([
      "consent",
      "update",
      { analytics_storage: "granted" },
    ]);
    expect(start).toMatchObject({ event: "gtm.js" });
    expect(consentEvent).toEqual({
      event: "consent_update",
      analytics_consent: "granted",
    });
    // GA's own tag sends page_view; a manual one would count the page twice.
    expect(JSON.stringify(entries())).not.toContain("page_view");

    const scripts = gtmScripts();
    expect(scripts).toHaveLength(1);
    expect(scripts[0].src).toBe(
      "https://www.googletagmanager.com/gtm.js?id=GTM-TEST1",
    );
    expect(scripts[0].async).toBe(true);
  });

  it("lets events through once the choice is stored", () => {
    analytics.storeConsent("granted");
    analytics.pushDataLayer("generate_lead", { form_name: "contact" });
    expect(entries()).toEqual([
      { event: "generate_lead", form_name: "contact" },
    ]);
  });

  it("a returning visitor who accepted gets GTM on load", () => {
    analytics.storeConsent("granted");
    analytics.loadGtmIfGranted();
    expect(gtmScripts()).toHaveLength(1);
  });
});

describe("withdrawing consent", () => {
  it("denies analytics in the running container and deletes GA cookies", () => {
    analytics.storeConsent("granted");
    analytics.applyConsent("granted");
    document.cookie = "_ga=GA1.1.1.1;path=/;domain=.economycodes.com";
    document.cookie = "_ga_ABC123=GS1.1.1;path=/;domain=.economycodes.com";
    document.cookie = "_ga=GA1.1.2.2;path=/";
    document.cookie = "other=keep;path=/";

    analytics.storeConsent("denied");
    analytics.applyConsent("denied");

    expect(entries().slice(-2)).toEqual([
      ["consent", "update", { analytics_storage: "denied" }],
      { event: "consent_update", analytics_consent: "denied" },
    ]);
    expect(document.cookie).toBe("other=keep");

    const before = window.dataLayer!.length;
    analytics.pushDataLayer("phone_click", { link_location: "hero" });
    expect(window.dataLayer).toHaveLength(before);
  });

  it("declining on a first visit pushes nothing", () => {
    analytics.storeConsent("denied");
    analytics.applyConsent("denied");
    expect(window.dataLayer ?? []).toEqual([]);
    expect(gtmScripts()).toHaveLength(0);
  });
});

it("no container ID means no GTM", async () => {
  vi.stubEnv("NEXT_PUBLIC_GTM_ID", "");
  vi.resetModules();
  const off = await import("@/lib/analytics");
  off.storeConsent("granted");
  off.applyConsent("granted");
  expect(off.GTM_ID).toBeUndefined();
  expect(gtmScripts()).toHaveLength(0);
});
