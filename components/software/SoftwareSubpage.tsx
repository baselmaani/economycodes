import type { AppLocale } from "@/i18n/routing";
import { getLocalized } from "@/lib/i18n-content";
import { getAbsoluteUrl } from "@/lib/routes";
import { getSoftwareSubpageContent } from "@/lib/cms/content";
import {
  isSoftwarePagePublic,
  softwarePages,
  visibleSoftwareSubpages,
} from "@/content/software";
import { softwareSubpages } from "@/content/software-pages";
import { getSoftwareShot } from "@/content/software-screenshots";
import { buildSoftwareRef } from "@/lib/structured-data/software";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { PageBreadcrumbs } from "@/components/page/PageBreadcrumbs";
import { BoknovaBand } from "./BoknovaBand";
import {
  SoftwareCtaBand,
  SoftwareFaqSection,
  SoftwareFeatureRow,
  SoftwareHero,
  SoftwareRelated,
  SoftwareSteps,
} from "./SoftwareSections";

type SubpageKey = keyof typeof softwareSubpages;

/**
 * Shared layout of the feature and integration pages: hero, one worked
 * workflow, feature sections, FAQ, links to the other pages, and the CTA.
 */
export async function SoftwareSubpage({
  pageKey,
  locale,
}: {
  pageKey: SubpageKey;
  locale: AppLocale;
}) {
  const entry = softwarePages[pageKey];
  const overview = softwarePages.overview;
  const content = await getSoftwareSubpageContent(pageKey);
  const pending = entry.status !== "live";

  const title = getLocalized(content.hero.title, locale);
  const lead = getLocalized(content.hero.lead, locale);
  const overviewLabel = getLocalized(overview.navLabel, locale);
  const pageUrl = getAbsoluteUrl(entry.route, locale);
  const pageLabel = getLocalized(entry.navLabel, locale);
  const related = [overview, ...visibleSoftwareSubpages()].filter(
    (page) => page.key !== pageKey && isSoftwarePagePublic(page.key),
  );

  return (
    <>
      <PageJsonLd
        pageKey={entry.cmsKey}
        locale={locale}
        url={pageUrl}
        breadcrumb
        about={buildSoftwareRef(getAbsoluteUrl(overview.route, locale))}
        primaryImage={
          content.hero.shot && getSoftwareShot(content.hero.shot, locale)
        }
      />
      <SoftwareHero
        locale={locale}
        breadcrumbs={
          <PageBreadcrumbs
            locale={locale}
            items={[
              { label: overviewLabel, routeKey: overview.route },
              { label: pageLabel },
            ]}
            currentUrl={pageUrl}
            tone="dark"
          />
        }
        eyebrow={getLocalized(content.hero.eyebrow, locale)}
        title={title}
        lead={lead}
        shot={content.hero.shot}
        boknova={entry.boknova}
        pending={pending}
      />

      {pending && content.pendingNote ? (
        <div className="bg-amber-50 py-4 text-center text-sm text-amber-900">
          {getLocalized(content.pendingNote, locale)}
        </div>
      ) : null}

      <SoftwareSteps
        locale={locale}
        id="sa-fungerar-det"
        title={getLocalized(content.workflow.title, locale)}
        lead={getLocalized(content.workflow.lead, locale)}
        steps={content.workflow.steps}
        pending={pending}
      />

      {content.features.map((feature, index) => (
        <SoftwareFeatureRow
          key={feature.id}
          feature={feature}
          locale={locale}
          index={index + 1}
        />
      ))}

      {/* Continues the feature sections' alternating background. */}
      <BoknovaBand
        locale={locale}
        boknova={entry.boknova}
        tone={content.features.length % 2 === 0 ? "card" : "base"}
      />
      <SoftwareFaqSection faqs={content.faqs} locale={locale} url={pageUrl} />
      <SoftwareRelated pages={related} locale={locale} />
      <SoftwareCtaBand locale={locale} boknova={entry.boknova} />
    </>
  );
}
