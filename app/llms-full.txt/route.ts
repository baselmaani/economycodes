import { SHOW_SOURCES } from "@/content/display";
import type { Faq } from "@/content/types";
import { blocksToMarkdown } from "@/lib/content/markdown";
import { routing, type AppLocale } from "@/i18n/routing";
import { getArticleLocales } from "@/lib/article-lookup";
import { getLocalized } from "@/lib/i18n-content";
import { getFaqsForService } from "@/lib/related-content";
import {
  getArticleAlternateLinks,
  getServiceAlternateLinks,
} from "@/lib/routes";
import { getIndexablePages } from "@/lib/seo/indexable";
import {
  getServiceContent,
  getSoftwareOverviewContent,
  getSoftwareSubpageContent,
  type CmsArticle,
  type CmsService,
} from "@/lib/cms/content";
import { getFaqs } from "@/lib/cms/site";
import { llmsIntro } from "@/lib/llms";
import { getAbsoluteUrl } from "@/lib/routes";
import { liveSoftwarePages, softwarePages } from "@/content/software";
import { softwareSubpages } from "@/content/software-pages";
import type { SoftwareFaq } from "@/content/software-pages";
import type { SoftwareOverviewContent } from "@/lib/cms/software-content";

// Same cadence as /llms.txt, so dashboard edits show up without a rebuild.
export const revalidate = 3600;

const LANGUAGE_NAMES: Record<AppLocale, string> = {
  sv: "Svenska",
  en: "English",
  ar: "العربية",
};

function bulletList(title: string, items: string[]): string[] {
  return items.length === 0
    ? []
    : [`**${title}**`, items.map((item) => `- ${item}`).join("\n")];
}

function faqsToMarkdown(faqs: Faq[], locale: AppLocale): string[] {
  return faqs.map(
    (faq) =>
      `**${getLocalized(faq.question, locale)}**\n${getLocalized(faq.answer, locale)}`,
  );
}

function serviceSection(
  service: CmsService,
  faqs: Faq[],
  locale: AppLocale,
  articles: CmsArticle[],
): string {
  const url = getServiceAlternateLinks(service)[locale];
  return [
    `### ${getLocalized(service.heading, locale)}`,
    `URL: ${url}`,
    getLocalized(service.summary, locale),
    ...bulletList("Who it's for", getLocalized(service.whoItsFor, locale)),
    ...bulletList(
      "What's included",
      getLocalized(service.whatsIncluded, locale),
    ),
    ...bulletList("How it works", getLocalized(service.process, locale)),
    ...bulletList(
      "What to prepare",
      getLocalized(service.whatToPrepare, locale),
    ),
    // Nested under the page's own "###" heading.
    ...blocksToMarkdown(getLocalized(service.body, locale), {
      locale,
      articles,
    }),
    // The same FAQs the service page shows.
    ...faqsToMarkdown(getFaqsForService(faqs, service.key), locale),
    ...bulletList(
      "Sources",
      (SHOW_SOURCES ? (service.sources ?? []) : []).map(
        ({ label, url }) => `[${label}](${url})`,
      ),
    ),
    `Last reviewed: ${service.lastReviewed}`,
  ].join("\n\n");
}

function articleSection(
  article: CmsArticle,
  faqs: Faq[],
  locale: AppLocale,
  articles: CmsArticle[],
): string {
  const url = getArticleAlternateLinks(article)[locale];
  const updated = article.updatedAt ?? article.publishedAt;
  return [
    `### ${getLocalized(article.title, locale)}`,
    `URL: ${url}\nUpdated: ${updated}`,
    getLocalized(article.excerpt, locale),
    ...blocksToMarkdown(getLocalized(article.body, locale), {
      locale,
      articles,
    }),
    ...faqsToMarkdown(
      faqs.filter((faq) => article.faqIds?.includes(faq.id)),
      locale,
    ),
  ].join("\n\n");
}

/** The accounting software: overview, features, integrations and the live pages' FAQs. */
async function loadSoftware(): Promise<{
  overview: SoftwareOverviewContent;
  subpageFaqs: SoftwareFaq[];
}> {
  const live = liveSoftwarePages().filter(
    (page) => page.key in softwareSubpages,
  );
  const [overview, subpages] = await Promise.all([
    getSoftwareOverviewContent(),
    Promise.all(
      live.map((page) =>
        getSoftwareSubpageContent(page.key as keyof typeof softwareSubpages),
      ),
    ),
  ]);
  return { overview, subpageFaqs: subpages.flatMap((page) => page.faqs) };
}

function softwareSection(
  locale: AppLocale,
  {
    overview: softwareOverview,
    subpageFaqs,
  }: Awaited<ReturnType<typeof loadSoftware>>,
): string {
  const softwareIntegrations = softwareOverview.integrations;
  return [
    `### ${getLocalized(softwareOverview.hero.title, locale)}`,
    `URL: ${getAbsoluteUrl(softwarePages.overview.route, locale)}`,
    getLocalized(softwareOverview.hero.lead, locale),
    ...bulletList(
      getLocalized(softwareOverview.featuresTitle, locale),
      softwareOverview.features.map(
        (feature) =>
          `${getLocalized(feature.title, locale)}: ${getLocalized(feature.body, locale)}`,
      ),
    ),
    ...bulletList(
      getLocalized(softwareIntegrations.title, locale),
      softwareIntegrations.items.map(
        (item) =>
          `${getLocalized(item.name, locale)}: ${getLocalized(item.what, locale)} ${getLocalized(item.who, locale)}`,
      ),
    ),
    ...[...softwareOverview.faqs, ...subpageFaqs].map(
      (faq) =>
        `**${getLocalized(faq.question, locale)}**\n${getLocalized(faq.answer, locale)}`,
    ),
  ].join("\n\n");
}

/**
 * The full text behind /llms.txt: every service, FAQ and published article,
 * per language, so answer engines can quote the site without crawling it.
 */
export async function GET() {
  const indexable = await getIndexablePages();
  const [services, faqs, software] = await Promise.all([
    Promise.all(
      indexable.services.map((service) => getServiceContent(service)),
    ),
    getFaqs(),
    loadSoftware(),
  ]);
  const indexedArticles = indexable.articles;
  const generalFaqs = faqs.filter(
    (faq) => faq.scope === "global" || faq.scope === "digital",
  );

  const sections = routing.locales.map((locale) =>
    [
      `## ${LANGUAGE_NAMES[locale]}`,
      ...faqsToMarkdown(generalFaqs, locale),
      ...services.map((service) =>
        serviceSection(service, faqs, locale, indexedArticles),
      ),
      softwareSection(locale, software),
      ...indexedArticles
        .filter((article) => getArticleLocales(article).includes(locale))
        .map((article) =>
          articleSection(article, faqs, locale, indexedArticles),
        ),
    ].join("\n\n"),
  );

  const body = `${await llmsIntro()}\n\n${sections.join("\n\n")}\n`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      // The whole site's text in one file: answer engines may fetch it, but
      // it must not compete with the pages themselves in search results.
      "X-Robots-Tag": "noindex",
    },
  });
}
