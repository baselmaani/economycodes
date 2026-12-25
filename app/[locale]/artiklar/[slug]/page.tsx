import { SHOW_SOURCES } from "@/content/display";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import type { AppLocale } from "@/i18n/routing";
import { getPathname, Link } from "@/i18n/navigation";
import {
  getAbsoluteUrl,
  getArticleAlternateLinks,
  getArticleSlug,
  getServiceAlternateLinks,
  getServiceHref,
} from "@/lib/routes";
import { getArticleLocales } from "@/lib/article-lookup";
import { buildMetadata } from "@/lib/seo/metadata";
import {
  getArticleBySlug,
  getArticleBySlugInAnyLocale,
  getPageContent,
  getPublishedArticles,
  getServiceContent,
} from "@/lib/cms/content";
import { getArticleSeo } from "@/lib/cms/metadata";
import { getFaqsByIds, getPerson } from "@/lib/cms/site";
import { absoluteUrl } from "@/lib/site";
import { getArticleOgImageUrl } from "@/lib/seo/og-image";
import { buildArticleJsonLd } from "@/lib/structured-data/article";
import { articleId } from "@/lib/structured-data/ids";
import { linkedTerms } from "@/lib/structured-data/linked-pages";
import { localizedImage } from "@/lib/structured-data/image";
import { buildWebPageJsonLd } from "@/lib/structured-data/webpage";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data/breadcrumb";
import { buildFaqJsonLd } from "@/lib/structured-data/faq";
import { getLocalized } from "@/lib/i18n-content";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { ArticleBody } from "@/components/content/ArticleBody";
import { PersonProfileCard } from "@/components/marketing/PersonProfileCard";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { Reveal } from "@/components/motion/Reveal";
import { getRelatedServicesForArticle } from "@/lib/related-content";

interface ArticlePageParams {
  locale: AppLocale;
  slug: string;
}

// Articles published after the build are rendered on first request
// (dynamicParams defaults to true) and cached until the dashboard
// invalidates the "cms:articles" tag.
export async function generateStaticParams() {
  const articles = await getPublishedArticles();
  return articles.flatMap((article) =>
    getArticleLocales(article).map((locale) => ({
      locale,
      slug: getArticleSlug(locale, article),
    })),
  );
}

/**
 * The article for this locale and slug. A slug that belongs to another
 * language (e.g. /en/insights/<sv-slug>) is permanently redirected to this
 * locale's URL for the same article. An unknown slug, or an article that
 * isn't translated into this locale, resolves to undefined (a 404) rather
 * than serving the Swedish text under another language's URL.
 */
/** The article's social-sharing image: the one set in the dashboard, or its generated card. */
function articleOgImage(
  article: { seo: { ogImage?: { src: string } } },
  locale: AppLocale,
  slug: string,
): string {
  return article.seo.ogImage
    ? absoluteUrl(article.seo.ogImage.src)
    : getArticleOgImageUrl(locale, slug);
}

async function resolveArticle(locale: AppLocale, slug: string) {
  const exact = await getArticleBySlug(locale, slug);
  if (exact) return exact;

  const translated = await getArticleBySlugInAnyLocale(slug);
  if (!translated || !getArticleLocales(translated).includes(locale)) {
    return undefined;
  }

  const target = getPathname({
    locale,
    href: {
      pathname: "/artiklar/[slug]",
      params: { slug: getArticleSlug(locale, translated) },
    },
  });
  // Arabic paths come back unencoded; the Location header must be ASCII.
  permanentRedirect(encodeURI(decodeURI(target)));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<ArticlePageParams>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = await resolveArticle(locale, slug);
  if (!article) return {};

  const { title, description } = getArticleSeo(article, locale);
  const meta = buildMetadata({
    locale,
    title,
    description,
    alternates: getArticleAlternateLinks(article),
    ogImage: articleOgImage(article, locale, slug),
    noindex: article.seo.noindex,
    article: {
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      authors: [getAbsoluteUrl("/om-hadi", locale)],
    },
  });
  // Article headlines are already 55-80 characters; the layout's
  // " | Economy Codes" suffix would push them past what search results show.
  return { ...meta, title: { absolute: title } };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<ArticlePageParams>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const article = await resolveArticle(locale, slug);
  if (!article) notFound();

  const t = await getTranslations({ locale, namespace: "common" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  // resolveArticle() only returns an article that exists in this locale.
  const articleUrl = getArticleAlternateLinks(article)[locale]!;
  const body = article.body;
  // Author, FAQs and services as edited in the dashboard.
  const [author, indexPage, articleFaqs, relatedServices] = await Promise.all([
    getPerson(),
    getPageContent("artiklar"),
    getFaqsByIds(article.faqIds ?? []),
    Promise.all(getRelatedServicesForArticle(article).map(getServiceContent)),
  ]);
  const sources = SHOW_SOURCES ? (article.sources ?? []) : [];
  const links = { locale, articles: await getPublishedArticles() };

  return (
    <Container
      as="article"
      size="content"
      className="prose prose-neutral py-12 sm:py-16"
    >
      <JsonLd
        data={buildWebPageJsonLd({
          url: articleUrl,
          name: getLocalized(article.title, locale),
          description: getLocalized(article.excerpt, locale),
          locale,
          breadcrumb: true,
          mainEntity: articleId(articleUrl),
          primaryImage: localizedImage(article.coverImage, locale),
          datePublished: article.publishedAt,
          dateModified: article.updatedAt ?? article.publishedAt,
        })}
      />
      <JsonLd
        data={buildArticleJsonLd({
          article,
          author,
          locale,
          url: articleUrl,
          authorUrl: getAbsoluteUrl("/om-hadi", locale),
          fallbackImage: articleOgImage(article, locale, slug),
          index: {
            url: getAbsoluteUrl("/artiklar", locale),
            name: getLocalized(indexPage.seo.title, locale),
          },
          relatedServices: relatedServices.map((service) => ({
            name: getLocalized(service.name, locale),
            url: getServiceAlternateLinks(service)[locale],
          })),
          terms: body && linkedTerms(getLocalized(body, locale), links),
          body: body && getLocalized(body, locale),
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: nav("home"), url: getAbsoluteUrl("/", locale) },
          { name: nav("insights"), url: getAbsoluteUrl("/artiklar", locale) },
          {
            name: getLocalized(article.title, locale),
            url: articleUrl,
          },
        ])}
      />
      <JsonLd
        data={buildFaqJsonLd(
          articleFaqs,
          locale,
          `article:${article.id}`,
          articleUrl,
        )}
      />
      <Breadcrumbs
        items={[
          { label: nav("home"), routeKey: "/" },
          { label: nav("insights"), routeKey: "/artiklar" },
          { label: getLocalized(article.title, locale) },
        ]}
      />
      <Reveal>
        <h1>{getLocalized(article.title, locale)}</h1>
        <p className="text-muted-foreground not-prose text-sm">
          <Link href="/om-hadi" className="text-primary hover:underline">
            {author.name}
          </Link>
          {" — "}
          {getLocalized(author.title, locale)}
          {" · "}
          {t("published")}:{" "}
          <time dateTime={article.publishedAt}>{article.publishedAt}</time>
          {article.updatedAt && article.updatedAt !== article.publishedAt && (
            <>
              {" · "}
              {t("lastReviewed")}:{" "}
              <time dateTime={article.updatedAt}>{article.updatedAt}</time>
            </>
          )}
        </p>
        {article.coverImage && (
          <div className="not-prose relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl">
            <Image
              src={article.coverImage.src}
              alt={getLocalized(article.coverImage.alt, locale)}
              fill
              priority
              sizes="(min-width: 768px) 720px, 100vw"
              className="object-cover"
            />
          </div>
        )}
        {body && (
          <ArticleBody blocks={getLocalized(body, locale)} links={links} />
        )}
      </Reveal>
      {sources.length > 0 && (
        <section className="not-prose mt-10">
          <h2 className="text-lg font-semibold">{t("sources")}</h2>
          <ul className="text-muted-foreground mt-3 flex list-disc flex-col gap-1.5 ps-5 text-sm">
            {sources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      {articleFaqs.length > 0 && (
        <Reveal className="not-prose mt-12">
          <h2 className="text-lg font-semibold">{t("faqTitle")}</h2>
          <div className="mt-4">
            <FaqAccordion faqs={articleFaqs} locale={locale} />
          </div>
        </Reveal>
      )}
      {relatedServices.length > 0 && (
        <section className="not-prose mt-12">
          <h2 className="text-lg font-semibold">{nav("services")}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {relatedServices.map((service) => (
              <li key={service.key}>
                <Link
                  href={getServiceHref(locale, service)}
                  className="border-border bg-card hover:border-primary/40 block h-full rounded-2xl border p-5 transition-colors"
                >
                  <span className="font-semibold">
                    {getLocalized(service.name, locale)}
                  </span>
                  <span className="text-muted-foreground mt-1 block text-sm">
                    {getLocalized(service.teaser, locale)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className="not-prose border-border mt-12 border-t pt-8">
        <PersonProfileCard
          person={author}
          locale={locale}
          learnMoreLabel={t("aboutHadiLink")}
          facebookLabel={t("facebook")}
          compact
        />
      </div>
    </Container>
  );
}
