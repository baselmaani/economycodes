import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MapPin } from "@/components/icons/lucide";

import { getPathname, Link } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import {
  getLocationAlternateLinks,
  getLocationSlug,
  locationPages,
  resolveCityBySlug,
  resolveCityBySlugInAnyLocale,
  resolveLocationBySlug,
  resolveLocationBySlugInAnyLocale,
  services,
} from "@/lib/routes";
import { isCityPreview, visibleCityPages } from "@/content/city-pages";
import { buildMetadata } from "@/lib/seo/metadata";
import { CityLandingPage } from "@/components/page/CityLandingPage";
import { getPageContent, getPublishedArticles } from "@/lib/cms/content";
import { officeId } from "@/lib/structured-data/organization";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { buildPageMetadata } from "@/lib/cms/metadata";
import { locationPageKey } from "@/lib/cms/pages";
import { getLocalized } from "@/lib/i18n-content";
import { getInquiryHref } from "@/lib/contact-links";
import { ArticleBody } from "@/components/content/ArticleBody";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ServiceCard } from "@/components/marketing/ServiceCard";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { ContactActions } from "@/components/page/ContactActions";
import { FaqBlock } from "@/components/page/FaqBlock";
import { PageBreadcrumbs } from "@/components/page/PageBreadcrumbs";
import { PageHero } from "@/components/page/PageHero";
import { accountingHero } from "@/content/accounting";
import { swedenHubText } from "@/content/sweden-hub";
import { offerings } from "@/content/offerings";
import { getLocations } from "@/lib/cms/site";

interface LocationPageParams {
  locale: AppLocale;
  slug: string;
}

// dynamicParams stays at its default (true) so a slug from another language
// reaches resolveOffice and can be redirected; unknown slugs still 404.

/**
 * The office page for this locale and slug. A slug that belongs to another
 * language (e.g. /ar/<office route>/trollhattan) is permanently redirected
 * to this locale's URL for the same office (or city).
 */
function resolveOffice(locale: AppLocale, slug: string) {
  const exact = resolveLocationBySlug(locale, slug);
  if (exact) return exact;
  // A city page answers its own slug; resolveCity renders it.
  if (resolveCityBySlug(locale, slug)) return undefined;

  const translated =
    resolveLocationBySlugInAnyLocale(slug) ??
    resolveCityBySlugInAnyLocale(slug);
  if (!translated) return undefined;

  const target = getPathname({
    locale,
    href: {
      pathname: "/redovisningsbyra/[slug]",
      params: { slug: getLocationSlug(locale, translated) },
    },
  });
  // Arabic paths come back unencoded; the Location header must be ASCII.
  permanentRedirect(encodeURI(decodeURI(target)));
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    [...locationPages, ...visibleCityPages()].map((page) => ({
      locale,
      slug: getLocationSlug(locale, page),
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<LocationPageParams>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = resolveOffice(locale, slug);
  if (!page) {
    const city = resolveCityBySlug(locale, slug);
    if (!city) return {};
    return buildMetadata({
      locale,
      title: getLocalized(city.metaTitle, locale),
      description: getLocalized(city.metaDescription, locale),
      alternates: getLocationAlternateLinks(city),
      // A pending page in a preview build is never indexed.
      noindex: city.status !== "live" || isCityPreview(),
    });
  }

  return buildPageMetadata(locationPageKey(page.locationId), locale, {
    alternates: getLocationAlternateLinks(page),
  });
}

export default async function LocationPage({
  params,
}: {
  params: Promise<LocationPageParams>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const page = resolveOffice(locale, slug);
  if (!page) {
    const city = resolveCityBySlug(locale, slug);
    if (city) return <CityLandingPage page={city} locale={locale} />;
  }
  // The office as edited under Business info in the dashboard. Its
  // structured data is the #office node in the root layout's site graph.
  const location = (await getLocations()).find(
    (l) => l.id === page?.locationId,
  );
  if (!page || !location) notFound();

  const t = await getTranslations({ locale, namespace: "common" });
  const content = await getPageContent(locationPageKey(page.locationId));

  const city = getLocalized(page.cityName, locale);
  // Headings, areas, FAQs and body as edited in the dashboard (lib/cms/pages/locations.ts).
  const text = (key: string) =>
    getLocalized(content.text[key], locale).replace("{city}", city);
  const title = text("title");
  const nearbyAreas = getLocalized(content.lists.nearbyAreas, locale);
  const pageFaqs = content.collections.faqs.map((faq, index) => ({
    id: `${page.locationId}-faq-${index}`,
    question: faq.question,
    answer: faq.answer,
  }));
  const offering = offerings.redovisning;
  const pageUrl = getLocationAlternateLinks(page)[locale];
  const featuredServices = page.serviceKeys
    .map((key) => services[key])
    .filter(Boolean);
  const otherOffices = locationPages.filter(
    (other) => other.locationId !== page.locationId,
  );
  const links = { locale, articles: await getPublishedArticles() };

  return (
    <article>
      <PageJsonLd
        pageKey={locationPageKey(page.locationId)}
        locale={locale}
        url={pageUrl}
        breadcrumb
        mainEntity={officeId(page.locationId)}
      />
      <PageHero
        breadcrumbs={
          <PageBreadcrumbs
            locale={locale}
            items={[
              {
                label: getLocalized(offering.label, locale),
                routeKey: offering.route,
              },
              {
                label: getLocalized(swedenHubText.heading, locale),
                routeKey: "/redovisningsbyra",
              },
              { label: title },
            ]}
            currentUrl={pageUrl}
          />
        }
        eyebrow={getLocalized(accountingHero.eyebrow, locale)}
        eyebrowIcon={MapPin}
        title={title}
        lead={<p>{getLocalized(content.text.intro, locale)}</p>}
        actions={
          <ContactActions
            href={getInquiryHref(locale, offering.inquiry)}
            label={getLocalized(offering.cta, locale)}
            ctaId="location-hero"
          />
        }
      />

      <Container size="content" className="py-12">
        <div className="grid gap-6 sm:grid-cols-2">
          <section className="border-border bg-card rounded-2xl border p-6">
            <h2 className="text-xl font-semibold">{text("officeTitle")}</h2>
            <address className="text-muted-foreground mt-3 not-italic">
              <span dir="ltr" className="block text-start">
                {getLocalized(location.name, locale)}
                <br />
                {location.streetAddress}
                <br />
                {location.postalCode} {location.city}
              </span>
            </address>
            <a
              href={location.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:underline"
            >
              <MapPin size={16} aria-hidden="true" />
              {t("getDirections")}
            </a>
          </section>
          <section className="border-border bg-card rounded-2xl border p-6">
            <h2 className="text-xl font-semibold">{text("areasTitle")}</h2>
            <ul className="text-muted-foreground mt-3 flex flex-wrap gap-2">
              {nearbyAreas.map((area) => (
                <li
                  key={area}
                  className="bg-secondary/60 rounded-full px-3 py-1 text-sm"
                >
                  {area}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="prose prose-neutral mt-10 max-w-none">
          <ArticleBody
            blocks={getLocalized(content.blocks.body, locale)}
            links={links}
          />
        </div>
      </Container>

      <Section tone="tint">
        <Container size="content">
          <h2 className="text-2xl font-semibold">{text("servicesTitle")}</h2>
          <RevealGroup step={80} className="mt-6 grid gap-6 sm:grid-cols-2">
            {featuredServices.map((service) => (
              <ServiceCard
                key={service.key}
                service={service}
                locale={locale}
                readMoreLabel={t("readMore")}
              />
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <FaqBlock
        faqs={pageFaqs}
        locale={locale}
        title={text("faqTitle")}
        page={`location:${page.locationId}`}
        url={pageUrl}
      />

      <Container size="content" className="pb-16">
        {otherOffices.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold">
              {text("otherOfficeTitle")}
            </h2>
            <ul className="mt-2 flex flex-col">
              {otherOffices.map((other) => (
                <li key={other.locationId}>
                  <Link
                    href={{
                      pathname: "/redovisningsbyra/[slug]",
                      params: { slug: getLocationSlug(locale, other) },
                    }}
                    className="text-primary inline-flex min-h-11 items-center font-medium hover:underline"
                  >
                    {getLocalized(other.title, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </Container>
    </article>
  );
}
