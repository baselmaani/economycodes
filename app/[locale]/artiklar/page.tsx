import type { Metadata } from "next";
import Image from "next/image";
import { FileText } from "@/components/icons/lucide";
import { getTranslations, setRequestLocale } from "next-intl/server";

import type { AppLocale } from "@/i18n/routing";
import { getArticleLocales, getArticleSlug } from "@/lib/article-lookup";
import {
  getAbsoluteUrl,
  getAlternateLinks,
  getArticleAlternateLinks,
} from "@/lib/routes";
import { buildPageMetadata } from "@/lib/cms/metadata";
import { getLocalized } from "@/lib/i18n-content";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { IconTile } from "@/components/marketing/IconTile";
import { Button } from "@/components/ui/button";
import { getPageContent, getPublishedArticles } from "@/lib/cms/content";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data/breadcrumb";
import { buildItemListJsonLd } from "@/lib/structured-data/collection";
import { itemListId } from "@/lib/structured-data/ids";
import { JsonLd } from "@/components/seo/JsonLd";

const comingSoon = {
  sv: "Vi arbetar på att publicera artiklar om redovisning, skatt och företagande i Sverige. Kom gärna tillbaka snart.",
  en: "We're working on publishing articles about accounting, tax, and running a business in Sweden. Please check back soon.",
  ar: "نعمل على نشر مقالات حول المحاسبة والضرائب وإدارة الأعمال في السويد. يرجى العودة قريبًا.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata("artiklar", locale, {
    alternates: getAlternateLinks("/artiklar"),
  });
}

export default async function ArticlesIndexPage({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const nav = await getTranslations({ locale, namespace: "nav" });
  const common = await getTranslations({ locale, namespace: "common" });
  // Only the articles translated into this language have a page to link to;
  // ones set to noindex stay reachable by URL but aren't promoted here.
  const articles = (await getPublishedArticles()).filter(
    (article) =>
      !article.seo.noindex && getArticleLocales(article).includes(locale),
  );
  const page = await getPageContent("artiklar");
  const pageUrl = getAbsoluteUrl("/artiklar", locale);

  return (
    <Container size="wide" className="py-12 sm:py-16">
      <PageJsonLd
        type="CollectionPage"
        pageKey="artiklar"
        locale={locale}
        url={pageUrl}
        breadcrumb
        mainEntity={articles.length > 0 ? itemListId(pageUrl) : undefined}
      />
      <JsonLd
        data={buildItemListJsonLd(
          pageUrl,
          articles.map((article) => ({
            name: getLocalized(article.title, locale),
            url: getArticleAlternateLinks(article)[locale]!,
          })),
        )}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: nav("home"), url: getAbsoluteUrl("/", locale) },
          { name: nav("insights"), url: pageUrl },
        ])}
      />
      <Breadcrumbs
        items={[
          { label: nav("home"), routeKey: "/" },
          { label: nav("insights") },
        ]}
      />
      <Reveal>
        <h1 className="text-page-h1 mt-4 font-semibold text-balance">
          {getLocalized(page.text.heading, locale)}
        </h1>
        <p className="text-muted-foreground text-body mt-3 max-w-2xl">
          {getLocalized(page.seo.description, locale)}
        </p>
      </Reveal>

      {articles.length === 0 ? (
        <Reveal delay={80}>
          <div className="border-border bg-card mt-8 flex flex-col items-center gap-3 rounded-2xl border p-10 text-center">
            <IconTile icon={FileText} />
            <p className="text-muted-foreground text-body max-w-md">
              {getLocalized(comingSoon, locale)}
            </p>
            <Button render={<Link href="/tjanster" />} variant="outline">
              {nav("services")}
            </Button>
          </div>
        </Reveal>
      ) : (
        <RevealGroup
          step={80}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {articles.map((article) => (
            <Link
              key={article.id}
              href={{
                pathname: "/artiklar/[slug]",
                params: { slug: getArticleSlug(locale, article) },
              }}
              className="group focus-visible:ring-ring block h-full rounded-2xl focus-visible:ring-2 focus-visible:outline-none"
            >
              <article className="border-border bg-card ring-border group-hover:ring-primary/30 flex h-full flex-col overflow-hidden rounded-2xl border shadow-sm ring-1 transition-all duration-200 ease-(--ease-standard) group-hover:-translate-y-1 group-hover:shadow-md">
                {article.coverImage && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={article.coverImage.src}
                      alt={getLocalized(article.coverImage.alt, locale)}
                      fill
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <h2 className="text-lg font-semibold text-balance">
                    {getLocalized(article.title, locale)}
                  </h2>
                  <p className="text-muted-foreground text-body">
                    {getLocalized(article.excerpt, locale)}
                  </p>
                  <p className="text-muted-foreground mt-auto pt-2 text-xs">
                    {common("published")}:{" "}
                    <time dateTime={article.publishedAt}>
                      {article.publishedAt}
                    </time>
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </RevealGroup>
      )}
    </Container>
  );
}
