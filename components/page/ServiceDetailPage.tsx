import Image from "next/image";
import { getTranslations } from "next-intl/server";
import {
  ClipboardCheck,
  FileCheck2,
  Info,
  Users,
} from "@/components/icons/lucide";

import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { getArticleLocales } from "@/lib/article-lookup";
import { getArticleSlug, getServiceAlternateLinks } from "@/lib/routes";
import { getOfferingServices } from "@/lib/service-lookup";
import { getPublishedArticles, getServiceContent } from "@/lib/cms/content";
import {
  getFaqsForService,
  getRelatedArticlesForService,
} from "@/lib/related-content";
import { buildServiceJsonLd } from "@/lib/structured-data/service";
import { serviceId } from "@/lib/structured-data/ids";
import { localizedImage } from "@/lib/structured-data/image";
import { getContactHref } from "@/lib/contact-links";
import { getLocalized } from "@/lib/i18n-content";
import { getBodyHeadings } from "@/lib/content/headings";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { servicePageKey } from "@/lib/cms/pages";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ServiceCard } from "@/components/marketing/ServiceCard";
import { PersonProfileCard } from "@/components/marketing/PersonProfileCard";
import { IconTile } from "@/components/marketing/IconTile";
import { GridPattern } from "@/components/marketing/decor/GridPattern";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { CheckList } from "@/components/page/CheckList";
import { InlineText } from "@/components/content/InlineText";
import { TableBlock } from "@/components/content/TableBlock";
import { ContactActions } from "@/components/page/ContactActions";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqBlock } from "@/components/page/FaqBlock";
import { PageBreadcrumbs } from "@/components/page/PageBreadcrumbs";
import { PageHero } from "@/components/page/PageHero";
import {
  ServiceOrbit,
  ServicePortrait,
} from "@/components/page/ServiceHeroVisual";
import { TableOfContents } from "@/components/page/TableOfContents";
import { SHOW_SOURCES } from "@/content/display";
import {
  getServiceGroup,
  getServiceIcon,
  getServiceOffering,
  serviceGroups,
} from "@/content/service-icons";
import { offerings } from "@/content/offerings";
import { getFaqs, getPerson } from "@/lib/cms/site";
import type { Service } from "@/content/types";

/**
 * The body of every service detail page, whichever offering it belongs to
 * (app/[locale]/{tjanster,digital-marknadsforing,systemutveckling}/[slug]).
 * Breadcrumb, CTA and related services come from the service's offering.
 * The route resolves the service first (lib/service-page.ts).
 */
export async function ServiceDetailPage({
  locale,
  service: baseService,
}: {
  locale: AppLocale;
  service: Service;
}) {
  // Texts, lists, body and hero image as edited in the dashboard.
  const service = await getServiceContent(baseService);

  const t = await getTranslations({ locale, namespace: "common" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const s = await getTranslations({ locale, namespace: "service" });
  // FAQs and the consultant's profile as edited in the dashboard.
  const [faqs, person] = await Promise.all([getFaqs(), getPerson()]);
  const serviceFaqs = getFaqsForService(faqs, service.key);
  const alternates = getServiceAlternateLinks(service);
  const canonicalUrl = alternates[locale];
  const publishedArticles = await getPublishedArticles();
  const links = { locale, articles: publishedArticles };
  const relatedArticles = getRelatedArticlesForService(
    publishedArticles.filter(
      (article) =>
        !article.seo.noindex && getArticleLocales(article).includes(locale),
    ),
    service.key,
  ).slice(0, 3);

  // getServiceIcon looks up a stable, module-level icon component by key --
  // its identity never changes across renders, so this isn't dynamic
  // component creation despite the lint heuristic where it's used below.
  const Icon = getServiceIcon(service.key);
  const group = getServiceGroup(service.key);
  const offeringKey = getServiceOffering(service.key);
  // Related services come from the same group, so never another offering.
  const groupServices = getOfferingServices(offeringKey).filter(
    (other) => getServiceGroup(other.key) === group,
  );
  const offering = offerings[offeringKey];
  const parentCrumb = {
    label: getLocalized(offering.label, locale),
    routeKey: offering.route,
  };
  // The CTA preselects this service in the contact form.
  const contactHref = getContactHref(locale, service.key);
  const currentIndex = groupServices.findIndex((s) => s.key === service.key);
  const relatedServices = groupServices
    .slice(currentIndex + 1)
    .concat(groupServices.slice(0, currentIndex))
    .slice(0, 3);
  const body = getLocalized(service.body, locale);
  const headings = getBodyHeadings(body);
  const headingIds = new Map(headings.map(({ index, id }) => [index, id]));
  const mainHeadings = headings.filter((heading) => heading.level === 2);

  return (
    <article>
      <JsonLd
        data={buildServiceJsonLd(
          service,
          locale,
          canonicalUrl,
          parentCrumb.label,
        )}
      />
      <PageJsonLd
        pageKey={servicePageKey(service.key)}
        locale={locale}
        url={canonicalUrl}
        breadcrumb
        mainEntity={serviceId(canonicalUrl)}
        primaryImage={localizedImage(service.heroImage, locale)}
        // lastReviewed names Hadi as reviewer: only the accounting pages.
        lastReviewed={
          offeringKey === "redovisning" ? service.lastReviewed : undefined
        }
      />

      <PageHero
        tone="dark"
        // Room for the cards that overlap the hero's lower edge.
        className="pb-36 sm:pb-40 lg:pb-44"
        breadcrumbs={
          <PageBreadcrumbs
            locale={locale}
            items={[parentCrumb, { label: getLocalized(service.name, locale) }]}
            currentUrl={canonicalUrl}
            tone="dark"
          />
        }
        eyebrow={serviceGroups[group][locale]}
        eyebrowIcon={Icon}
        // The keyword-led search title ("Bokföring för småföretag i
        // Sverige") rather than the bare service name.
        title={getLocalized(service.heading, locale)}
        lead={<p>{getLocalized(service.summary, locale)}</p>}
        actions={
          <ContactActions
            href={contactHref}
            label={getLocalized(offering.cta, locale)}
            tone="dark"
            className="justify-start"
            ctaId="service-hero"
          />
        }
        visual={
          service.heroImage ? (
            <Image
              src={service.heroImage.src}
              alt={getLocalized(service.heroImage.alt, locale)}
              width={service.heroImage.width}
              height={service.heroImage.height}
              sizes="(min-width: 1024px) 50vw, 100vw"
              loading="eager"
              fetchPriority="high"
              className="aspect-[3/2] w-full rounded-3xl border border-white/20 object-cover shadow-2xl"
            />
          ) : offeringKey === "redovisning" && person.heroPhoto ? (
            <ServicePortrait
              person={person}
              photo={person.heroPhoto}
              icon={Icon}
              locale={locale}
            />
          ) : (
            <ServiceOrbit
              icon={Icon}
              related={groupServices
                .filter((other) => other.key !== service.key)
                .map((other) => getServiceIcon(other.key))}
            />
          )
        }
        hideVisualOnMobile={!service.heroImage}
      />

      <Section className="pt-0 sm:pt-0 lg:pt-0">
        {/* The two cards sit half on the hero. Not wrapped in Reveal: their
            top edge is on the first screen. */}
        <Container className="relative z-10 -mt-20 grid gap-6 lg:-mt-24 lg:grid-cols-[2fr_3fr]">
          <div className="border-border bg-card rounded-3xl border p-7 shadow-lg sm:p-9">
            <div className="flex items-center gap-4">
              <IconTile icon={Users} size="lg" />
              <h2 className="text-2xl font-semibold">{s("whoItsForTitle")}</h2>
            </div>
            <CheckList
              variant="dot"
              className="text-body mt-6 gap-4"
              items={getLocalized(service.whoItsFor, locale)}
            />
          </div>
          <div className="border-border bg-card rounded-3xl border p-7 shadow-lg sm:p-9">
            <div className="flex items-center gap-4">
              <IconTile icon={ClipboardCheck} size="lg" />
              <h2 className="text-2xl font-semibold">
                {s("whatsIncludedTitle")}
              </h2>
            </div>
            <CheckList
              variant="dot"
              className="text-body mt-6 grid gap-x-8 gap-y-4 md:grid-cols-2"
              items={getLocalized(service.whatsIncluded, locale)}
            />
          </div>
        </Container>

        <Container className="mt-16 grid items-start gap-10 sm:mt-20 lg:mt-24 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <Reveal>
            <section>
              <h2 className="text-3xl font-semibold tracking-tight lg:text-4xl">
                {s("processTitle")}
              </h2>
              <ol className="mt-8 flex flex-col gap-8">
                {getLocalized(service.process, locale).map((step, index) => (
                  <li
                    key={step}
                    className="group relative flex items-start gap-5"
                  >
                    <span
                      aria-hidden="true"
                      className="bg-primary/25 absolute start-[1.4375rem] top-14 -bottom-6 w-0.5 group-last:hidden"
                    />
                    <span
                      dir="ltr"
                      className="bg-primary flex size-12 shrink-0 items-center justify-center rounded-full text-lg font-semibold text-white"
                    >
                      {index + 1}
                    </span>
                    <span className="pt-2.5 text-lg leading-relaxed">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          <Reveal delay={120}>
            <section className="bg-brand-gradient relative overflow-hidden rounded-3xl p-7 text-white shadow-lg sm:p-9">
              <GridPattern className="inset-0 size-full text-white/[0.07]" />
              <div className="relative">
                <IconTile icon={FileCheck2} tone="white" size="lg" />
                <h2 className="mt-5 text-2xl font-semibold">
                  {s("prepareTitle")}
                </h2>
                <CheckList
                  variant="dotDark"
                  className="text-body mt-5 gap-4"
                  items={getLocalized(service.whatToPrepare, locale)}
                />
              </div>
            </section>
          </Reveal>
        </Container>
      </Section>

      <Section tone="card">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,50rem)_18rem] lg:justify-between xl:grid-cols-[minmax(0,50rem)_24rem] xl:gap-12">
          <div className="min-w-0">
            <section className="prose prose-neutral max-w-none">
              {body.map((block, index) => {
                if (block.type === "heading") {
                  const Tag = block.level === 2 ? "h2" : "h3";
                  return (
                    <Tag
                      key={index}
                      id={headingIds.get(index)}
                      className="mt-12 scroll-mt-24 text-2xl font-semibold tracking-tight text-balance first:mt-0 lg:scroll-mt-28 lg:text-3xl"
                    >
                      {block.text}
                    </Tag>
                  );
                }
                if (block.type === "paragraph") {
                  return (
                    <p
                      key={index}
                      className="text-muted-foreground text-body mt-3"
                    >
                      <InlineText text={block.text} links={links} />
                    </p>
                  );
                }
                if (block.type === "list") {
                  return (
                    <CheckList
                      key={index}
                      variant="dot"
                      className="text-body mt-5 list-none ps-0 [&>li]:my-0 [&>li]:ps-0"
                      items={block.items}
                      links={links}
                    />
                  );
                }
                if (block.type === "table") {
                  return (
                    <TableBlock
                      key={index}
                      table={block}
                      links={links}
                      strong
                    />
                  );
                }
                if (block.type === "disclaimer") {
                  return (
                    <div
                      key={index}
                      className="border-border bg-secondary/40 mt-6 flex items-start gap-3 rounded-xl border p-5"
                    >
                      <Info
                        size={18}
                        className="text-primary mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <p className="text-muted-foreground text-sm">
                        <InlineText text={block.text} links={links} />
                      </p>
                    </div>
                  );
                }
                return null;
              })}
            </section>
            {SHOW_SOURCES && service.sources?.length ? (
              <section className="mt-10">
                <h2 className="text-xl font-semibold">{s("sourcesTitle")}</h2>
                <ul className="mt-2 flex flex-col">
                  {service.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        // The authorities' pages are in Swedish.
                        lang="sv"
                        className="text-primary inline-flex min-h-11 items-center text-sm font-medium hover:underline"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <aside className="flex flex-col gap-6">
            {/* Follows the text on wide screens. Smaller ones have the fixed
              StickyActionBar for contact instead. On short windows the list
              of headings scrolls, so the contact card always fits. */}
            <div className="hidden flex-1 lg:block">
              <div className="sticky top-26 flex max-h-[calc(100dvh-8rem)] flex-col gap-6">
                {mainHeadings.length > 2 && (
                  <TableOfContents
                    title={s("onThisPageTitle")}
                    headings={mainHeadings}
                    className="min-h-32 overflow-y-auto"
                  />
                )}
                <div className="bg-brand-gradient shrink-0 rounded-2xl p-6 text-white shadow-md">
                  <p className="mb-4 text-xl font-semibold">
                    {s("ctaQuestion")}
                  </p>
                  <ContactActions
                    href={contactHref}
                    label={getLocalized(offering.cta, locale)}
                    tone="dark"
                    className="justify-start"
                    ctaId="service-sidebar"
                    // FloatingContactButtons shows both next to this card.
                    showPhone={false}
                    showWhatsApp={false}
                  />
                </div>
              </div>
            </div>
            {/* Hadi's card presents him as an authorized accountant, which is
              only relevant on the accounting services. */}
            {offeringKey === "redovisning" && (
              <section>
                <h2 className="text-2xl font-semibold">{nav("about")}</h2>
                <div className="border-border bg-card mt-4 rounded-2xl border p-6 shadow-sm">
                  <PersonProfileCard
                    person={person}
                    locale={locale}
                    learnMoreLabel={t("aboutHadiLink")}
                    facebookLabel={t("facebook")}
                    compact
                    sidebar
                  />
                </div>
              </section>
            )}
          </aside>
        </Container>
      </Section>

      <FaqBlock
        faqs={serviceFaqs}
        locale={locale}
        title={t("faqTitle")}
        page={`service:${service.key}`}
        url={canonicalUrl}
        layout="split"
      />

      <Section tone="card">
        <Container className="flex flex-col gap-16">
          {relatedServices.length > 0 && (
            <section>
              <h2 className="text-3xl font-semibold tracking-tight lg:text-4xl">
                {s("relatedServicesTitle")}
              </h2>
              <RevealGroup
                step={80}
                className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {relatedServices.map((related) => (
                  <ServiceCard
                    key={related.key}
                    service={related}
                    locale={locale}
                    readMoreLabel={t("readMore")}
                  />
                ))}
              </RevealGroup>
            </section>
          )}

          {relatedArticles.length > 0 && (
            <section>
              <h2 className="text-3xl font-semibold tracking-tight lg:text-4xl">
                {t("relatedArticles")}
              </h2>
              <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedArticles.map((article) => (
                  <li key={article.id}>
                    <Link
                      href={{
                        pathname: "/artiklar/[slug]",
                        params: { slug: getArticleSlug(locale, article) },
                      }}
                      className="border-border bg-card hover:border-primary/40 block h-full rounded-2xl border p-5 transition-colors"
                    >
                      <span className="font-semibold">
                        {getLocalized(article.title, locale)}
                      </span>
                      <span className="text-muted-foreground mt-1 block text-sm">
                        {getLocalized(article.excerpt, locale)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <p className="text-muted-foreground text-xs">
            {/* The accounting pages state rules and deadlines that Hadi, as
              the authorized consultant, checks; the JSON-LD names him as
              reviewedBy too. */}
            {offeringKey === "redovisning" && (
              <>
                {s("reviewedBy")}{" "}
                <Link href="/om-hadi" className="underline underline-offset-2">
                  {person.name}
                </Link>
                {" · "}
              </>
            )}
            {t("lastReviewed")}: {service.lastReviewed}
          </p>
        </Container>
      </Section>

      <CtaBand
        title={s("ctaQuestion")}
        actions={
          <ContactActions
            href={contactHref}
            label={getLocalized(offering.cta, locale)}
            tone="dark"
            ctaId="service-cta-band"
          />
        }
      />
    </article>
  );
}
