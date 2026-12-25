import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import type { AppLocale, StaticAppPathname } from "@/i18n/routing";
import { getLocalized } from "@/lib/i18n-content";
import { getOfferingServices, getServiceHref } from "@/lib/service-lookup";
import { getLocationSlug } from "@/lib/location-lookup";
import { locationPages } from "@/content/location-pages";
import { getInquiryHref } from "@/lib/contact-links";
import { servicesList } from "@/content/services";
import { ACCOUNTING_GROUPS, groupServices } from "@/content/service-icons";
import { business } from "@/content/business";
import { getBoknovaUrl } from "@/content/boknova";
import { primaryNav } from "@/content/nav";
import { offerings } from "@/content/offerings";
import { liveSoftwarePages } from "@/content/software";
import { softwareCommon } from "@/content/software-pages";
import { getBusiness } from "@/lib/cms/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { HeaderScrollShell } from "@/components/layout/HeaderScrollShell";
import { DesktopNav } from "@/components/nav/DesktopNav";
import { LanguageSwitcher } from "@/components/nav/LanguageSwitcher";
import {
  MobileMenu,
  type MobileOfferingMenu,
  type MobileServiceGroup,
  type MobileSoftwareLink,
} from "@/components/nav/MobileMenu";

/** Primary nav items that get their own dropdown instead of a plain link. */
const DROPDOWN_ROUTES = new Set([
  "/tjanster",
  "/digital-marknadsforing",
  "/systemutveckling",
  "/bokforingsprogram",
]);

export async function Header({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: "common" });
  const tHome = await getTranslations({ locale, namespace: "home" });
  const tNav = await getTranslations({ locale, namespace: "nav" });

  const grouped = groupServices(servicesList, ACCOUNTING_GROUPS, locale);
  // Only names and slugs cross into the client bundle, not the full
  // content/services.ts (every service's copy in three languages).
  const mobileGroups: MobileServiceGroup[] = grouped.map(
    ({ group, label, services }) => ({
      group,
      label,
      services: services.map((service) => ({
        key: service.key,
        name: getLocalized(service.name, locale),
        href: getServiceHref(locale, service),
      })),
    }),
  );

  // Marketing and development: one flat dropdown of services each, with a
  // link to the offering's hub.
  const flatMenus = (
    [
      ["marknadsforing", tHome("digitalCta")],
      ["utveckling", tNav("allDevelopment")],
    ] as const
  ).map(([key, hubLabel]) => ({
    key,
    label: getLocalized(offerings[key].navLabel, locale),
    whoDoesIt: getLocalized(offerings[key].whoDoesIt, locale),
    hubRoute: offerings[key].route,
    hubLabel,
    services: getOfferingServices(key),
  }));
  const mobileOfferings: MobileOfferingMenu[] = flatMenus.map((menu) => ({
    key: menu.key,
    label: menu.label,
    hubRoute: menu.hubRoute,
    hubLabel: menu.hubLabel,
    services: menu.services.map((service) => ({
      key: service.key,
      name: getLocalized(service.name, locale),
      href: getServiceHref(locale, service),
    })),
  }));
  const accountingLabel = getLocalized(offerings.redovisning.navLabel, locale);

  // The overview page is each menu's "see all" link.
  const softwareLinks: MobileSoftwareLink[] = liveSoftwarePages()
    .filter((page) => page.key !== "overview")
    .map((page) => ({
      key: page.key,
      routeKey: page.route,
      label: getLocalized(page.navLabel, locale),
      summary: getLocalized(page.summary, locale),
    }));
  const softwareLabel = getLocalized(
    offerings.bokforingsprogram.navLabel,
    locale,
  );
  const logInLabel = getLocalized(softwareCommon.logIn, locale);
  const demoLabel = getLocalized(softwareCommon.bookDemo, locale);
  const demoHref = getInquiryHref(locale, "demo");
  const boknova = {
    madeBy: getLocalized(softwareCommon.madeBy, locale),
    tryLabel: getLocalized(softwareCommon.tryBoknova, locale),
    href: getBoknovaUrl("home", locale),
  };

  return (
    <HeaderScrollShell>
      <Container>
        <div className="flex h-16 items-center justify-between gap-3 lg:h-20 xl:gap-4">
          <Link
            href="/"
            className="focus-visible:ring-ring flex min-h-11 shrink-0 items-center gap-2 rounded-md transition-opacity hover:opacity-80 focus-visible:ring-3 focus-visible:outline-none"
          >
            <Image
              src="/media/optimized/logo-horizontal.webp"
              alt={business.brandName}
              width={180}
              height={75}
              loading="eager"
              className="h-9 w-auto lg:h-10"
            />
          </Link>

          <DesktopNav
            menuLabel={tNav("menuLabel")}
            accounting={{
              label: accountingLabel,
              whoDoesIt: getLocalized(offerings.redovisning.whoDoesIt, locale),
              allLabel: tNav("allAccounting"),
              groups: mobileGroups,
              officesLabel: tNav("offices"),
              offices: locationPages.map((page) => ({
                id: page.locationId,
                label: getLocalized(page.title, locale),
                href: {
                  pathname: "/redovisningsbyra/[slug]",
                  params: { slug: getLocationSlug(locale, page) },
                },
              })),
              allSwedenLabel: tNav("allSweden"),
              insightsLabel: tNav("insights"),
            }}
            flatMenus={flatMenus.map((menu, index) => ({
              ...mobileOfferings[index],
              whoDoesIt: menu.whoDoesIt,
            }))}
            software={{
              label: softwareLabel,
              whoDoesIt: getLocalized(
                offerings.bokforingsprogram.whoDoesIt,
                locale,
              ),
              allLabel: tNav("allSoftware"),
              boknova,
              links: softwareLinks,
              demoLabel,
              demoHref,
              logInLabel,
            }}
            plainLinks={primaryNav
              .filter(
                (l) =>
                  l.routeKey !== "/" &&
                  !DROPDOWN_ROUTES.has(l.routeKey) &&
                  l.routeKey !== "/artiklar" &&
                  l.routeKey !== "/kontakt",
              )
              .map((link) => ({
                routeKey: link.routeKey as StaticAppPathname,
                label: getLocalized(link.label, locale),
              }))}
          />

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Button
              render={<Link href="/kontakt" />}
              size="default"
              className="hidden sm:inline-flex"
            >
              {t("contactUs")}
            </Button>
            <MobileMenu
              locale={locale}
              business={await getBusiness()}
              serviceGroups={mobileGroups}
              offeringMenus={mobileOfferings}
              softwareLinks={softwareLinks}
              softwareHubLabel={tNav("allSoftware")}
              boknova={boknova}
              logInLabel={logInLabel}
              accountingHubLabel={tNav("allAccounting")}
              demoLabel={demoLabel}
              demoHref={demoHref}
            />
          </div>
        </div>
      </Container>
    </HeaderScrollShell>
  );
}
