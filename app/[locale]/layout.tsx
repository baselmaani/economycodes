import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { DirectionProvider } from "@base-ui/react/direction-provider";

import { routing, isRtlLocale, type AppLocale } from "@/i18n/routing";
import { pickClientMessages } from "@/i18n/client-messages";
import { defaultMetadataBase } from "@/lib/seo/metadata";
import { manrope, notoSansArabic } from "@/lib/fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyActionBar } from "@/components/marketing/StickyActionBar";
import { FloatingContactButtons } from "@/components/marketing/FloatingContactButtons";
import { SkipLink } from "@/components/common/SkipLink";
import { ContactClickTracker } from "@/components/analytics/ContactClickTracker";
import { CookieConsent } from "@/components/analytics/CookieConsent";
import { GtmLoader } from "@/components/analytics/GtmLoader";
import { GTM_ID } from "@/lib/analytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildSiteGraphJsonLd } from "@/lib/structured-data/organization";
import { getLocalized } from "@/lib/i18n-content";
import { locationPages } from "@/content/location-pages";
import { getPageContent } from "@/lib/cms/content";
import { locationPageKey } from "@/lib/cms/pages";
import { getBusiness, getLocations, getPerson } from "@/lib/cms/site";
import { getAbsoluteUrl, getLocationAlternateLinks } from "@/lib/routes";
import { getOfferingServices } from "@/lib/service-lookup";
import { servicesList } from "@/content/services";
import { offerings } from "@/content/offerings";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: defaultMetadataBase,
  title: {
    default: "Economy Codes",
    template: "%s | Economy Codes",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#20275e",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/**
 * Next.js allows the root layout to live under a dynamic segment
 * (app/[locale]/layout.tsx) for i18n -- this IS the root layout, owning
 * <html>/<body>. Reading locale from `params` (rather than the dynamic,
 * request-scoped next-intl getLocale()) keeps it static: known at build
 * time via generateStaticParams, so every page below can be fully
 * prerendered instead of server-rendered on every request. A URL that
 * doesn't match any locale segment at all is handled by
 * app/global-not-found.tsx, which supplies its own <html>/<body> since it
 * bypasses this layout entirely.
 */
export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Enables static rendering for this locale's pages.
  setRequestLocale(locale);

  const direction = isRtlLocale(locale) ? "rtl" : "ltr";
  const isArabic = locale === "ar";
  const [business, locations, person, home, locationContents, messages] =
    await Promise.all([
      getBusiness(),
      getLocations(),
      getPerson(),
      getPageContent("home"),
      Promise.all(
        locationPages.map((page) =>
          getPageContent(locationPageKey(page.locationId)),
        ),
      ),
      getMessages(),
    ]);

  return (
    <html
      lang={locale}
      dir={direction}
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${notoSansArabic.variable} h-full antialiased`}
    >
      <body
        // Bottom padding reserves room for the fixed mobile StickyActionBar
        // under the footer (not just under <main>), so nothing is hidden behind it.
        className={`flex min-h-full flex-col pb-[calc(3.5rem+env(safe-area-inset-bottom))] lg:pb-0 ${isArabic ? "font-arabic" : "font-sans"}`}
      >
        {/* Organization, WebSite and the consultant on every page, so each
            page's Service, Article and Breadcrumb nodes resolve to the same
            entities. */}
        <JsonLd
          data={buildSiteGraphJsonLd({
            business,
            locations,
            description: getLocalized(home.seo.description, locale),
            person,
            locale,
            profileUrl: getAbsoluteUrl("/om-hadi", locale),
            knowsAbout: servicesList.map((s) => getLocalized(s.name, locale)),
            personKnowsAbout: getOfferingServices("redovisning").map((s) =>
              getLocalized(s.name, locale),
            ),
            // The software is a product, not a service: it has its own node.
            offerings: [
              offerings.redovisning,
              offerings.marknadsforing,
              offerings.utveckling,
            ].map((offering) => ({
              label: getLocalized(offering.label, locale),
              url: getAbsoluteUrl(offering.route, locale),
            })),
            officeOptions: (location) => {
              const index = locationPages.findIndex(
                (p) => p.locationId === location.id,
              );
              const page = locationPages[index];
              if (!page) return {};
              const content = locationContents[index];
              return {
                url: getLocationAlternateLinks(page)[locale],
                areaServed: getLocalized(content.lists.nearbyAreas, locale),
                description: getLocalized(content.text.intro, locale),
              };
            },
          })}
        />
        <NextIntlClientProvider
          locale={locale as AppLocale}
          messages={pickClientMessages(messages)}
        >
          <DirectionProvider direction={direction}>
            <SkipLink />
            <Header locale={locale as AppLocale} />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer locale={locale as AppLocale} />
            <StickyActionBar business={business} />
            <FloatingContactButtons business={business} />
            {GTM_ID ? (
              <>
                {/* No GTM until the visitor accepts analytics. */}
                <GtmLoader />
                <ContactClickTracker />
                <CookieConsent />
              </>
            ) : null}
          </DirectionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
