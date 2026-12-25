import Image from "next/image";
import { Mail, Phone } from "@/components/icons/lucide";
import { getTranslations } from "next-intl/server";

import { getPathname, Link } from "@/i18n/navigation";
import {
  routing,
  type AppLocale,
  type StaticAppPathname,
} from "@/i18n/routing";
import { FacebookIcon } from "@/components/icons/FacebookIcon";
import { getLocalized } from "@/lib/i18n-content";
import { getBusiness, getLocations } from "@/lib/cms/site";
import { locationPages } from "@/content/location-pages";
import { swedenHubSeo } from "@/content/sweden-hub";
import { getLocationSlug } from "@/lib/routes";
import { localeNames } from "@/i18n/locale-names";
import { boknovaFooterLabel, getBoknovaUrl } from "@/content/boknova";
import { footerLegalNav, footerNav } from "@/content/nav";
import { Container } from "@/components/layout/Container";
import { CookieSettingsButton } from "@/components/analytics/CookieSettingsButton";
import { GTM_ID } from "@/lib/analytics";

// 44px tall tap targets on touch screens; the desktop layout stays compact.
const TAP = "inline-flex min-h-11 items-center lg:min-h-0";

export async function Footer({ locale }: { locale: AppLocale }) {
  const [business, locations] = await Promise.all([
    getBusiness(),
    getLocations(),
  ]);
  const t = await getTranslations({ locale, namespace: "footer" });
  const common = await getTranslations({ locale, namespace: "common" });
  const year = new Date().getFullYear();

  return (
    <footer
      data-track-location="footer"
      className="bg-brand-navy relative text-white"
    >
      <div
        aria-hidden="true"
        className="via-brand-bright absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent"
      />
      <Container size="wide">
        <div className="grid gap-10 py-14 sm:grid-cols-2 sm:py-16 lg:grid-cols-5 lg:gap-12">
          <div className="flex flex-col gap-4">
            <Image
              src="/media/optimized/logo-stacked.webp"
              alt={business.brandName}
              width={120}
              height={120}
              className="h-16 w-16"
            />
            <p className="text-sm text-white/70">{business.legalName}</p>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold text-white/90">
              {t("navTitle")}
            </h2>
            <ul className="flex flex-col lg:gap-2">
              {footerNav.map((link) => (
                <li key={link.routeKey}>
                  <Link
                    href={link.routeKey as StaticAppPathname}
                    className={`${TAP} text-sm text-white/70 transition-colors hover:text-white`}
                  >
                    {getLocalized(link.label, locale)}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={getBoknovaUrl("home", locale)}
                  rel="noopener"
                  className={`${TAP} text-sm text-white/70 transition-colors hover:text-white`}
                >
                  {getLocalized(boknovaFooterLabel, locale)}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold text-white/90">
              {t("officesTitle")}
            </h2>
            <ul className="flex flex-col gap-2 text-sm text-white/70 lg:gap-4">
              {locations.map((location) => {
                const page = locationPages.find(
                  (p) => p.locationId === location.id,
                );
                const address = `${location.streetAddress}, ${location.postalCode} ${location.city}`;
                return (
                  <li key={location.id} className="flex flex-col lg:gap-1">
                    {/* Keyword link text ("Redovisningsbyrå i Trollhättan")
                        to the office's local landing page. */}
                    {page ? (
                      <Link
                        href={{
                          pathname: "/redovisningsbyra/[slug]",
                          params: { slug: getLocationSlug(locale, page) },
                        }}
                        className={`${TAP} font-medium text-white/90 hover:text-white`}
                      >
                        {getLocalized(page.title, locale)}
                      </Link>
                    ) : null}
                    <a
                      href={location.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${TAP} hover:text-white`}
                    >
                      <bdi>{address}</bdi>
                    </a>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/redovisningsbyra"
                  className={`${TAP} font-medium text-white/90 hover:text-white`}
                >
                  {getLocalized(swedenHubSeo.title, locale)}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold text-white/90">
              {t("contactTitle")}
            </h2>
            <ul className="flex flex-col text-sm text-white/70 lg:gap-2">
              <li className="flex items-center gap-2">
                <Phone size={14} aria-hidden="true" />
                <a
                  href={business.phoneHref}
                  className={`${TAP} hover:text-white`}
                >
                  <span dir="ltr">{business.phone}</span>
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} aria-hidden="true" />
                <a
                  href={`mailto:${business.email}`}
                  className={`${TAP} hover:text-white`}
                >
                  {business.email}
                </a>
              </li>
              {business.orgNumber && (
                <li className="flex flex-wrap items-center gap-2 pt-1">
                  <span>Org.nr:</span>
                  {business.orgNumber}
                </li>
              )}
              {business.vatNumber && (
                <li className="flex flex-wrap items-center gap-2">
                  <span>VAT:</span>
                  {business.vatNumber}
                </li>
              )}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold text-white/90">
              {t("legalTitle")}
            </h2>
            <ul className="flex flex-col lg:gap-2">
              {footerLegalNav.map((link) => (
                <li key={link.routeKey}>
                  <Link
                    href={link.routeKey as StaticAppPathname}
                    className={`${TAP} text-sm text-white/70 transition-colors hover:text-white`}
                  >
                    {getLocalized(link.label, locale)}
                  </Link>
                </li>
              ))}
              {GTM_ID ? (
                <li>
                  <CookieSettingsButton
                    label={t("cookieSettings")}
                    className={`${TAP} text-start text-sm text-white/70 transition-colors hover:text-white`}
                  />
                </li>
              ) : null}
            </ul>
            <h2 className="mt-6 mb-3 text-sm font-semibold text-white/90">
              {t("followTitle")}
            </h2>
            <a
              href={business.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={common("facebook")}
              // A 44px target around the 20px icon, aligned with the text.
              className="-ms-3 inline-flex size-11 items-center justify-center text-white/70 hover:text-white"
            >
              <FacebookIcon size={20} />
            </a>
            <h2 className="mt-6 mb-3 text-sm font-semibold text-white/90">
              {t("languagesTitle")}
            </h2>
            {/* Crawlable links to each language's homepage; the header
                switcher points at the current page's translation. */}
            <ul className="flex flex-wrap gap-x-4 text-sm lg:gap-y-2">
              {routing.locales.map((code) => (
                <li key={code}>
                  {/* A plain <a> to the unprefixed URL: Link with a locale
                      prop writes /sv, which only redirects to /. */}
                  <a
                    href={getPathname({ href: "/", locale: code })}
                    hrefLang={code}
                    lang={code}
                    aria-current={code === locale ? "true" : undefined}
                    className={`${TAP} text-white/70 transition-colors hover:text-white aria-[current=true]:text-white`}
                  >
                    {localeNames[code]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        &copy; {year} {business.legalName}. {t("rightsReserved")}
      </div>
    </footer>
  );
}
