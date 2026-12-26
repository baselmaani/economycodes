import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  ArrowDown,
  ArrowRight,
  Calculator,
  Lightbulb,
  Wrench,
} from "@/components/icons/lucide";

import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import type { IconComponent } from "@/components/icons/create-icon";
import { getAbsoluteUrl, getAlternateLinks } from "@/lib/routes";
import { getInquiryHref } from "@/lib/contact-links";
import { getLocalized } from "@/lib/i18n-content";
import { getPageContent } from "@/lib/cms/content";
import { buildPageMetadata } from "@/lib/cms/metadata";
import { getServicesListOgImageUrl } from "@/lib/seo/og-image";
import { cn } from "@/lib/utils";
import {
  ACCOUNTING_HUB_FAQ_IDS,
  accountingFit,
  accountingHero,
  accountingSections,
} from "@/content/accounting";
import { getFaqsByIds, getPerson } from "@/lib/cms/site";
import { processSteps } from "@/content/home";
import { offerings } from "@/content/offerings";
import { servicesList } from "@/content/services";
import { SOFTWARE_NAME } from "@/content/software";
import { softwareCommon } from "@/content/software-pages";
import {
  ACCOUNTING_GROUPS,
  getServiceIcon,
  groupServices,
  type ServiceGroup,
} from "@/content/service-icons";
import type { Localized } from "@/content/types";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { GridPattern } from "@/components/marketing/decor/GridPattern";
import { IconTile } from "@/components/marketing/IconTile";
import { SectionHeading } from "@/components/marketing/SectionHeading";
import { ServiceCard } from "@/components/marketing/ServiceCard";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { CheckList } from "@/components/page/CheckList";
import { ContactActions } from "@/components/page/ContactActions";
import { CtaBand } from "@/components/page/CtaBand";
import { FaqBlock } from "@/components/page/FaqBlock";
import { PageBreadcrumbs } from "@/components/page/PageBreadcrumbs";
import { PageHero } from "@/components/page/PageHero";
import {
  ServiceOrbit,
  ServicePortrait,
} from "@/components/page/ServiceHeroVisual";
import { ProcessSteps } from "@/components/page/ProcessSteps";
import { ServiceCatalogJsonLd } from "@/components/page/ServiceCatalogJsonLd";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { buttonVariants } from "@/components/ui/button";

const { groupLeads } = accountingSections;

/** The shortcut cards under the hero, one per group of services. */
const GROUP_CARDS: Partial<
  Record<ServiceGroup, { icon: IconComponent; lead: Localized<string> }>
> = {
  core: { icon: Calculator, lead: groupLeads.core },
  advisory: { icon: Lightbulb, lead: groupLeads.advisory },
  specialist: { icon: Wrench, lead: groupLeads.specialist },
};

const groupId = (group: ServiceGroup) => `tjanster-${group}`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata("tjanster", locale, {
    alternates: getAlternateLinks("/tjanster"),
    ogImage: getServicesListOgImageUrl(locale),
  });
}

/**
 * Redovisning: the accounting offering's landing page. Marketing services
 * have their own hub (/digital-marknadsforing) and are not listed here.
 */
export default async function AccountingHubPage({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const common = await getTranslations({ locale, namespace: "common" });
  const page = await getPageContent("tjanster");
  const offering = offerings.redovisning;
  const label = getLocalized(offering.label, locale);
  const pageUrl = getAbsoluteUrl("/tjanster", locale);
  const intro = getLocalized(page.text.intro, locale);

  const grouped = groupServices(servicesList, ACCOUNTING_GROUPS, locale);
  const [hubFaqs, person] = await Promise.all([
    getFaqsByIds(ACCOUNTING_HUB_FAQ_IDS),
    getPerson(),
  ]);
  const consultation = (
    tone: "light" | "dark",
    ctaId: string,
    className?: string,
  ) => (
    <ContactActions
      href={getInquiryHref(locale, offering.inquiry)}
      label={getLocalized(offering.cta, locale)}
      tone={tone}
      ctaId={ctaId}
      className={className}
    />
  );

  return (
    <>
      <PageJsonLd
        type="CollectionPage"
        pageKey="tjanster"
        locale={locale}
        url={pageUrl}
        breadcrumb
        mainEntity={`${pageUrl}#service`}
      />
      <ServiceCatalogJsonLd
        locale={locale}
        name={getLocalized(page.text.heading, locale)}
        serviceType={label}
        description={intro}
        url={pageUrl}
        services={grouped.flatMap((group) => group.services)}
      />

      <PageHero
        tone="dark"
        // Room for the shortcut cards that overlap the hero's lower edge.
        className="pb-32 sm:pb-36 lg:pb-40"
        breadcrumbs={
          <PageBreadcrumbs
            locale={locale}
            items={[{ label }]}
            currentUrl={pageUrl}
            tone="dark"
          />
        }
        eyebrow={getLocalized(accountingHero.eyebrow, locale)}
        eyebrowIcon={Calculator}
        title={getLocalized(page.text.heading, locale)}
        lead={<p>{intro}</p>}
        actions={consultation("dark", "accounting-hero", "justify-start")}
        visual={
          person.heroPhoto ? (
            <ServicePortrait
              person={person}
              photo={person.heroPhoto}
              icon={Calculator}
              locale={locale}
            />
          ) : (
            <ServiceOrbit
              icon={Calculator}
              related={grouped[0].services.map((s) => getServiceIcon(s.key))}
            />
          )
        }
        hideVisualOnMobile
      />

      {/* What's included: every accounting service, grouped */}
      <Section id="tjanster" className="scroll-mt-20 pt-0 sm:pt-0 lg:pt-0">
        <Container>
          {/* Not wrapped in Reveal: on tall screens it's on the first one. */}
          <nav
            aria-label={getLocalized(accountingSections.servicesTitle, locale)}
            className="relative z-10 -mt-20"
          >
            <ul className="grid gap-4 lg:grid-cols-3 lg:gap-6">
              {grouped.map(({ group, label: groupLabel }) => {
                const card = GROUP_CARDS[group];
                if (!card) return null;
                return (
                  <li key={group}>
                    <a
                      href={`#${groupId(group)}`}
                      className="group border-border bg-card hover:border-primary/40 focus-visible:ring-ring flex h-full items-center gap-3 rounded-2xl border p-4 shadow-lg transition-colors focus-visible:ring-3 focus-visible:outline-none sm:gap-4 sm:p-5 lg:p-6"
                    >
                      <IconTile icon={card.icon} size="lg" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-lg leading-snug font-semibold">
                          {groupLabel}
                        </span>
                        <span className="text-muted-foreground mt-1 block text-sm">
                          {getLocalized(card.lead, locale)}
                        </span>
                      </span>
                      <ArrowDown
                        size={18}
                        aria-hidden="true"
                        className="text-primary shrink-0 transition-transform group-hover:translate-y-0.5"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Reveal className="mt-16 sm:mt-20">
            <SectionHeading
              title={getLocalized(accountingSections.servicesTitle, locale)}
              lead={getLocalized(accountingSections.servicesLead, locale)}
            />
          </Reveal>
          <div className="mt-12 flex flex-col gap-14">
            {grouped.map(({ group, label: groupLabel, services }) => {
              const isCore = group === "core";
              return (
                <div key={group} id={groupId(group)} className="scroll-mt-28">
                  <h3 className="mb-6 text-2xl font-semibold">{groupLabel}</h3>
                  <RevealGroup
                    step={60}
                    // No half-empty rows: two large and three smaller cards
                    // for the core services, then rows of three or two.
                    className={cn(
                      "grid gap-4 sm:grid-cols-2",
                      isCore &&
                        "lg:grid-cols-6 lg:[&>*]:col-span-2 sm:max-lg:[&>:first-child]:col-span-2 lg:[&>:nth-child(-n+2)]:col-span-3",
                      !isCore && services.length % 3 === 0 && "lg:grid-cols-3",
                    )}
                  >
                    {services.map((service) => (
                      <ServiceCard
                        headingLevel={4}
                        key={service.key}
                        service={service}
                        locale={locale}
                        readMoreLabel={common("readMore")}
                        size={isCore ? "lg" : "default"}
                      />
                    ))}
                  </RevealGroup>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Who it's for, and the difference from doing it yourself in Boknova */}
      <Section tone="card">
        <Container>
          <Reveal>
            <SectionHeading
              title={getLocalized(accountingFit.title, locale)}
              lead={getLocalized(accountingFit.lead, locale)}
            />
          </Reveal>
          <RevealGroup
            step={100}
            className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2"
          >
            <div className="bg-brand-gradient relative h-full overflow-hidden rounded-3xl p-7 text-white shadow-lg sm:p-9">
              <GridPattern className="inset-0 size-full text-white/[0.07]" />
              <div className="relative flex h-full flex-col">
                <IconTile icon={Calculator} tone="white" size="lg" />
                <h3 className="mt-5 text-2xl font-semibold">
                  {getLocalized(accountingFit.firm.title, locale)}
                </h3>
                <CheckList
                  variant="dotDark"
                  className="text-body mt-5 mb-8 gap-4"
                  items={getLocalized(accountingFit.firm.points, locale)}
                />
                <div className="mt-auto">
                  {consultation("dark", "accounting-fit", "justify-start")}
                </div>
              </div>
            </div>
            <div className="border-border bg-background flex h-full flex-col rounded-3xl border p-7 shadow-sm sm:p-9">
              <div className="flex items-center gap-3">
                <Image
                  src="/media/optimized/boknova-mark.webp"
                  alt=""
                  width={56}
                  height={56}
                  className="size-14"
                />
                <div>
                  <p className="text-lg font-semibold">{SOFTWARE_NAME}</p>
                  <p className="text-muted-foreground text-sm">
                    {getLocalized(softwareCommon.madeBy, locale)}
                  </p>
                </div>
              </div>
              <h3 className="mt-5 text-2xl font-semibold">
                {getLocalized(accountingFit.software.title, locale)}
              </h3>
              <CheckList
                variant="dot"
                className="text-body mt-5 mb-8 gap-4"
                items={getLocalized(accountingFit.software.points, locale)}
              />
              <div className="mt-auto">
                <Link
                  href="/bokforingsprogram"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "bg-card gap-2 text-sm",
                  )}
                >
                  {getLocalized(accountingFit.software.link, locale)}
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="rtl:rotate-180"
                  />
                </Link>
              </div>
            </div>
          </RevealGroup>
        </Container>
      </Section>

      <ProcessSteps
        locale={locale}
        title={getLocalized(accountingSections.processTitle, locale)}
        steps={processSteps}
        connected
      />

      <FaqBlock
        faqs={hubFaqs}
        locale={locale}
        title={common("faqTitle")}
        page="tjanster"
        url={pageUrl}
        tone="card"
        layout="split"
      />

      <CtaBand
        title={getLocalized(accountingSections.ctaTitle, locale)}
        body={getLocalized(accountingSections.ctaBody, locale)}
        actions={consultation("dark", "accounting-cta-band")}
      />
    </>
  );
}
