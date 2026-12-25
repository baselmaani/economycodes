import { getTranslations } from "next-intl/server";
import { ExternalLink, MapPin } from "@/components/icons/lucide";

import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { SHOW_SOURCES } from "@/content/display";
import type { CityPage } from "@/content/city-pages";
import { accountingHero } from "@/content/accounting";
import { counties } from "@/content/municipalities";
import { locationPages } from "@/content/location-pages";
import { offerings } from "@/content/offerings";
import { swedenHubText } from "@/content/sweden-hub";
import {
  getLocationAlternateLinks,
  getLocationSlug,
  services,
} from "@/lib/routes";
import { getInquiryHref } from "@/lib/contact-links";
import { getLocalized } from "@/lib/i18n-content";
import { getPublishedArticles } from "@/lib/cms/content";
import { getLocations, getPerson } from "@/lib/cms/site";
import { buildWebPageJsonLd } from "@/lib/structured-data/webpage";
import { buildCityServiceJsonLd } from "@/lib/structured-data/service";
import { ArticleBody } from "@/components/content/ArticleBody";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ServiceCard } from "@/components/marketing/ServiceCard";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { ContactActions } from "@/components/page/ContactActions";
import { FaqBlock } from "@/components/page/FaqBlock";
import { PageBreadcrumbs } from "@/components/page/PageBreadcrumbs";
import { PageHero } from "@/components/page/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";

/** The core accounting services, as on the office pages. */
const SERVICE_KEYS = [
  "bookkeeping",
  "vat-reporting",
  "payroll",
  "annual-closing",
  "tax-reporting",
  "business-registration",
];

/**
 * A city without an office (content/city-pages.ts): local authorities and
 * facts with sources, the nearest office, the services and the city's own
 * FAQs. Code-only copy; reviewed by hand before a page goes live.
 */
export async function CityLandingPage({
  page,
  locale,
}: {
  page: CityPage;
  locale: AppLocale;
}) {
  const [t, common, s] = await Promise.all([
    getTranslations({ locale, namespace: "location" }),
    getTranslations({ locale, namespace: "common" }),
    getTranslations({ locale, namespace: "service" }),
  ]);
  const [locations, person, articles] = await Promise.all([
    getLocations(),
    getPerson(),
    getPublishedArticles(),
  ]);

  const city = getLocalized(page.cityName, locale);
  const title = getLocalized(page.title, locale);
  const intro = getLocalized(page.intro, locale);
  const pageUrl = getLocationAlternateLinks(page)[locale];
  const offering = offerings.redovisning;
  const county = counties.find((c) =>
    c.municipalities.some((m) => m.code === page.municipalityCode),
  )!;
  const municipality = county.municipalities.find(
    (m) => m.code === page.municipalityCode,
  )!;
  const officePage = locationPages.find(
    (p) => p.locationId === page.nearestOfficeId,
  )!;
  const office = locations.find((l) => l.id === page.nearestOfficeId);
  const featured = SERVICE_KEYS.map((key) => services[key]).filter(Boolean);
  const faqs = page.faqs.map(({ id, question, answer }) => ({
    id,
    question,
    answer,
  }));
  const contact = (
    <ContactActions
      href={getInquiryHref(locale, offering.inquiry)}
      label={getLocalized(offering.cta, locale)}
      ctaId="city-hero"
    />
  );

  return (
    <article>
      <JsonLd
        data={buildWebPageJsonLd({
          url: pageUrl,
          name: getLocalized(page.metaTitle, locale),
          description: getLocalized(page.metaDescription, locale),
          locale,
          breadcrumb: true,
          mainEntity: `${pageUrl}#service`,
          lastReviewed: page.lastReviewed,
        })}
      />
      <JsonLd
        data={buildCityServiceJsonLd({
          name: title,
          description: intro,
          url: pageUrl,
          category: getLocalized(offering.label, locale),
          city: municipality.name,
          county: county.name.sv,
        })}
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
        lead={<p>{intro}</p>}
        actions={contact}
      />

      <Container size="content" className="py-12">
        <div className="grid gap-6 sm:grid-cols-2">
          <section className="border-border bg-card rounded-2xl border p-6">
            <h2 className="text-xl font-semibold">{t("nearestOfficeTitle")}</h2>
            <p className="text-muted-foreground mt-3 text-sm">
              {t("nearestOfficeNote", { city })}
            </p>
            <Link
              href={{
                pathname: "/redovisningsbyra/[slug]",
                params: { slug: getLocationSlug(locale, officePage) },
              }}
              className="text-primary mt-3 inline-flex min-h-11 items-center gap-2 font-medium hover:underline"
            >
              <MapPin size={16} aria-hidden="true" />
              {getLocalized(officePage.title, locale)}
            </Link>
            {office ? (
              <address className="text-muted-foreground not-italic">
                <span dir="ltr" className="block text-start text-sm">
                  {office.streetAddress}, {office.postalCode} {office.city}
                </span>
              </address>
            ) : null}
          </section>
          <section className="border-border bg-card rounded-2xl border p-6">
            <h2 className="text-xl font-semibold">
              {t("localContactsTitle", { city })}
            </h2>
            <ul className="mt-3 flex flex-col gap-3">
              {page.localContacts.map((item) => (
                <li key={item.url} className="text-sm">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    lang="sv"
                    className="text-primary inline-flex min-h-11 items-center gap-1.5 font-medium hover:underline"
                  >
                    {item.name}
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <p className="text-muted-foreground">
                    {getLocalized(item.role, locale)}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="prose prose-neutral mt-10 max-w-none">
          <ArticleBody
            blocks={getLocalized(page.body, locale)}
            links={{ locale, articles }}
          />
        </div>

        <section className="border-border bg-secondary/40 mt-10 rounded-2xl border p-6">
          <h2 className="text-xl font-semibold">
            {t("localFactsTitle", { city })}
          </h2>
          <ul className="mt-3 flex flex-col gap-3">
            {page.localFacts.map((fact) => (
              <li key={fact.source.url + getLocalized(fact.text, "sv")}>
                <p>{getLocalized(fact.text, locale)}</p>
                {SHOW_SOURCES ? (
                  <a
                    href={fact.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    lang="sv"
                    className="text-muted-foreground inline-flex min-h-11 items-center gap-1.5 text-sm underline underline-offset-2"
                  >
                    <span lang={locale}>{t("source")}:</span>{" "}
                    {fact.source.label}
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      </Container>

      <Section tone="tint">
        <Container size="content">
          <h2 className="text-2xl font-semibold">
            {t("servicesTitle", { city })}
          </h2>
          <RevealGroup step={80} className="mt-6 grid gap-6 sm:grid-cols-2">
            {featured.map((service) => (
              <ServiceCard
                key={service.key}
                service={service}
                locale={locale}
                readMoreLabel={common("readMore")}
              />
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <FaqBlock
        faqs={faqs}
        locale={locale}
        title={common("faqTitle")}
        page={`city:${page.id}`}
        url={pageUrl}
      />

      <Container size="content" className="pb-16">
        <p className="text-muted-foreground text-xs">
          {s("reviewedBy")}{" "}
          <Link href="/om-hadi" className="underline underline-offset-2">
            {person.name}
          </Link>
          {" · "}
          {common("lastReviewed")}: {page.lastReviewed}
        </p>
      </Container>
    </article>
  );
}
