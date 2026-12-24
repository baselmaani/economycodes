import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MapPin } from "@/components/icons/lucide";

import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import {
  getAbsoluteUrl,
  getAlternateLinks,
  getLocationAlternateLinks,
  getLocationSlug,
} from "@/lib/routes";
import { getInquiryHref } from "@/lib/contact-links";
import { getLocalized } from "@/lib/i18n-content";
import { getPageContent, getPublishedArticles } from "@/lib/cms/content";
import { buildPageMetadata } from "@/lib/cms/metadata";
import { buildItemListJsonLd } from "@/lib/structured-data/collection";
import { ORGANIZATION_ID, itemListId } from "@/lib/structured-data/ids";
import { accountingHero, accountingSections } from "@/content/accounting";
import { locationPages } from "@/content/location-pages";
import { visibleCityPages } from "@/content/city-pages";
import { counties } from "@/content/municipalities";
import { offerings } from "@/content/offerings";
import { swedenHubText } from "@/content/sweden-hub";
import { ArticleBody } from "@/components/content/ArticleBody";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ContactActions } from "@/components/page/ContactActions";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqBlock } from "@/components/page/FaqBlock";
import { PageBreadcrumbs } from "@/components/page/PageBreadcrumbs";
import { PageHero } from "@/components/page/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageJsonLd } from "@/components/seo/PageJsonLd";

const PAGE_KEY = "redovisningsbyra";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(PAGE_KEY, locale, {
    alternates: getAlternateLinks("/redovisningsbyra"),
  });
}

/**
 * The digital accounting service for all of Sweden: how it works, the two
 * offices, and every county and municipality (SCB), with the ones that have
 * a page of their own linked. City searches belong to those pages; this one
 * targets "redovisningsbyrå i hela Sverige".
 */
export default async function SwedenHubPage({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const common = await getTranslations({ locale, namespace: "common" });
  const content = await getPageContent(PAGE_KEY);
  const offering = offerings.redovisning;
  const pageUrl = getAbsoluteUrl("/redovisningsbyra", locale);
  const text = (key: string) => getLocalized(content.text[key], locale);
  const title = text("heading");
  const faqs = content.collections.faqs.map((faq, index) => ({
    id: `sweden-faq-${index}`,
    question: faq.question,
    answer: faq.answer,
  }));
  const officeByCode = new Map(
    locationPages.map((page) => [page.municipalityCode, page]),
  );
  const cityByCode = new Map(
    visibleCityPages().map((page) => [page.municipalityCode, page]),
  );
  // The offices and city pages the directory below links to.
  const localPages = [...locationPages, ...visibleCityPages()].map((page) => ({
    name: getLocalized(page.title, locale),
    url: getLocationAlternateLinks(page)[locale],
  }));
  const officeLabel = getLocalized(swedenHubText.officeLabel, locale);
  const links = { locale, articles: await getPublishedArticles() };
  const contact = (tone: "light" | "dark", ctaId: string) => (
    <ContactActions
      href={getInquiryHref(locale, offering.inquiry)}
      label={getLocalized(offering.cta, locale)}
      tone={tone}
      ctaId={ctaId}
    />
  );

  return (
    <>
      <PageJsonLd
        type="CollectionPage"
        pageKey={PAGE_KEY}
        locale={locale}
        url={pageUrl}
        breadcrumb
        mainEntity={ORGANIZATION_ID}
        mentions={itemListId(pageUrl)}
      />
      <JsonLd data={buildItemListJsonLd(pageUrl, localPages)} />
      <PageHero
        breadcrumbs={
          <PageBreadcrumbs
            locale={locale}
            items={[
              {
                label: getLocalized(offering.label, locale),
                routeKey: offering.route,
              },
              { label: title },
            ]}
            currentUrl={pageUrl}
          />
        }
        eyebrow={getLocalized(accountingHero.eyebrow, locale)}
        eyebrowIcon={MapPin}
        title={title}
        lead={<p>{text("intro")}</p>}
        actions={contact("light", "sweden-hero")}
      />

      <Container size="content" className="py-12">
        <div className="prose prose-neutral max-w-none">
          <ArticleBody
            blocks={getLocalized(content.blocks.body, locale)}
            links={links}
          />
        </div>
      </Container>

      <Section tone="tint" id="kommuner" className="scroll-mt-20">
        <Container>
          <h2 className="text-2xl font-semibold">{text("directoryTitle")}</h2>
          <p className="text-muted-foreground mt-2 max-w-3xl">
            {text("directoryLead")}
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {counties.map((county) => (
              <section
                key={county.code}
                aria-labelledby={`lan-${county.code}`}
                className="border-border bg-card rounded-2xl border p-5"
              >
                <h3
                  id={`lan-${county.code}`}
                  className="text-base font-semibold"
                >
                  {getLocalized(county.name, locale)}
                </h3>
                {/* Names as SCB writes them, in every language. */}
                <ul
                  lang={locale === "sv" ? undefined : "sv"}
                  className="text-muted-foreground mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm"
                >
                  {county.municipalities.map((municipality) => {
                    const office = officeByCode.get(municipality.code);
                    const city = cityByCode.get(municipality.code);
                    return (
                      <li key={municipality.code}>
                        {office ? (
                          <Link
                            href={{
                              pathname: "/redovisningsbyra/[slug]",
                              params: { slug: getLocationSlug(locale, office) },
                            }}
                            className="text-primary bg-primary/5 inline-flex min-h-11 items-center gap-1 rounded-md px-2 font-semibold whitespace-nowrap hover:underline lg:min-h-8"
                          >
                            <MapPin size={14} aria-hidden="true" />
                            {municipality.name}
                            <span lang={locale} className="font-normal">
                              ({officeLabel})
                            </span>
                          </Link>
                        ) : city ? (
                          <Link
                            href={{
                              pathname: "/redovisningsbyra/[slug]",
                              params: { slug: getLocationSlug(locale, city) },
                            }}
                            className="text-primary inline-flex min-h-11 items-center font-medium underline underline-offset-2 lg:min-h-8"
                          >
                            {municipality.name}
                          </Link>
                        ) : (
                          municipality.name
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </Section>

      <FaqBlock
        faqs={faqs}
        locale={locale}
        title={common("faqTitle")}
        page={PAGE_KEY}
        url={pageUrl}
      />

      <CtaBand
        title={getLocalized(accountingSections.ctaTitle, locale)}
        body={getLocalized(accountingSections.ctaBody, locale)}
        actions={contact("dark", "sweden-cta-band")}
      />
    </>
  );
}
