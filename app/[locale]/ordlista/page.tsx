import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { BookOpen } from "@/components/icons/lucide";

import type { AppLocale } from "@/i18n/routing";
import { getAbsoluteUrl, getAlternateLinks } from "@/lib/routes";
import { getInquiryHref } from "@/lib/contact-links";
import { getLocalized } from "@/lib/i18n-content";
import { getPageContent, getPublishedArticles } from "@/lib/cms/content";
import { buildPageMetadata } from "@/lib/cms/metadata";
import { linkedPageUrls } from "@/lib/structured-data/linked-pages";
import { buildGlossaryJsonLd } from "@/lib/structured-data/glossary";
import { SHOW_SOURCES } from "@/content/display";
import { sortedGlossaryTerms, type GlossaryTerm } from "@/content/glossary";
import { accountingSections } from "@/content/accounting";
import { offerings } from "@/content/offerings";
import { InlineText } from "@/components/content/InlineText";
import { Container } from "@/components/layout/Container";
import { ContactActions } from "@/components/page/ContactActions";
import { CtaBand } from "@/components/page/CtaBand";
import { PageBreadcrumbs } from "@/components/page/PageBreadcrumbs";
import { PageHero } from "@/components/page/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageJsonLd } from "@/components/seo/PageJsonLd";

const PAGE_KEY = "ordlista";

const SOURCE_LABEL = { sv: "Källa", en: "Source", ar: "المصدر" } as const;
const LETTERS_LABEL = {
  sv: "Bokstäver",
  en: "Letters",
  ar: "الحروف",
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(PAGE_KEY, locale, {
    alternates: getAlternateLinks("/ordlista"),
  });
}

/** First letter for grouping; digits ("3:12-reglerna") go under "#". */
function letterOf(term: GlossaryTerm): string {
  const first = term.sv.charAt(0).toLocaleUpperCase("sv");
  return /\p{L}/u.test(first) ? first : "#";
}

/**
 * Swedish accounting terms with their English and Arabic equivalents,
 * grouped A–Ö. Each term has its own #anchor, which `term:` links in body
 * text point at.
 */
export default async function GlossaryPage({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const content = await getPageContent(PAGE_KEY);
  const pageUrl = getAbsoluteUrl("/ordlista", locale);
  const title = getLocalized(content.text.heading, locale);
  const intro = getLocalized(content.text.intro, locale);
  const offering = offerings.redovisning;
  const links = { locale, articles: await getPublishedArticles() };

  const terms = sortedGlossaryTerms();
  const groups = new Map<string, GlossaryTerm[]>();
  for (const term of terms) {
    const letter = letterOf(term);
    groups.set(letter, [...(groups.get(letter) ?? []), term]);
  }
  const letterId = (letter: string) =>
    `bokstav-${letter === "#" ? "siffror" : letter.toLowerCase()}`;

  return (
    <>
      <PageJsonLd
        type="CollectionPage"
        pageKey={PAGE_KEY}
        locale={locale}
        url={pageUrl}
        breadcrumb
        mainEntity={`${pageUrl}#ordlista`}
      />
      <JsonLd
        data={buildGlossaryJsonLd({
          terms,
          locale,
          url: pageUrl,
          name: title,
          description: intro,
          linkedPages: (term) =>
            linkedPageUrls(getLocalized(term.definition, locale), links),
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
              { label: title },
            ]}
            currentUrl={pageUrl}
          />
        }
        eyebrow={`${terms.length} ${getLocalized(
          { sv: "ord", en: "terms", ar: "مصطلحًا" },
          locale,
        )}`}
        eyebrowIcon={BookOpen}
        title={title}
        lead={<p>{intro}</p>}
      />

      <Container size="content" className="py-12">
        <nav aria-label={getLocalized(LETTERS_LABEL, locale)}>
          <ul className="flex flex-wrap gap-1" lang="sv" dir="ltr">
            {[...groups.keys()].map((letter) => (
              <li key={letter}>
                <a
                  href={`#${letterId(letter)}`}
                  className="hover:bg-secondary focus-visible:ring-ring flex size-11 items-center justify-center rounded-md font-semibold focus-visible:ring-2 focus-visible:outline-none"
                >
                  {letter}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {[...groups.entries()].map(([letter, group]) => (
          <section
            key={letter}
            id={letterId(letter)}
            aria-labelledby={`${letterId(letter)}-rubrik`}
            className="mt-10 scroll-mt-24"
          >
            <h2
              id={`${letterId(letter)}-rubrik`}
              lang="sv"
              className="border-border border-b pb-2 text-2xl font-semibold"
            >
              {letter}
            </h2>
            <div className="divide-border divide-y">
              {group.map((term) => (
                <div key={term.id} id={term.id} className="scroll-mt-24 py-5">
                  <div>
                    <h3 lang="sv" className="text-lg font-semibold">
                      <bdi>{term.sv}</bdi>
                    </h3>
                    <p className="text-muted-foreground mt-1 flex flex-wrap gap-x-4 text-sm">
                      <bdi lang="en">{term.en}</bdi>
                      <span lang="ar" dir="rtl" className="font-arabic">
                        {term.ar}
                      </span>
                    </p>
                  </div>
                  <div className="[&_a]:text-primary mt-2 leading-relaxed [&_a]:underline [&_a]:underline-offset-2">
                    <p>
                      <InlineText
                        text={getLocalized(term.definition, locale)}
                        links={links}
                      />
                    </p>
                    {SHOW_SOURCES && term.source ? (
                      <p className="text-muted-foreground mt-1 text-xs">
                        {getLocalized(SOURCE_LABEL, locale)}:{" "}
                        <a
                          href={term.source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          lang="sv"
                          className="inline-flex min-h-11 items-center lg:min-h-0"
                        >
                          {term.source.label}
                        </a>
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </Container>

      <CtaBand
        title={getLocalized(accountingSections.ctaTitle, locale)}
        body={getLocalized(accountingSections.ctaBody, locale)}
        actions={
          <ContactActions
            href={getInquiryHref(locale, offering.inquiry)}
            label={getLocalized(offering.cta, locale)}
            tone="dark"
            ctaId="glossary-cta-band"
          />
        }
      />
    </>
  );
}
