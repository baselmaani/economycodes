import { ArrowRight } from "@/components/icons/lucide";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { getArticleLocales, getArticleSlug } from "@/lib/article-lookup";
import { getPublishedArticles } from "@/lib/cms/content";
import { getLocalized } from "@/lib/i18n-content";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/marketing/SectionHeading";
import type { SectionProps } from "../types";

const SHOWN = 3;

/**
 * The newest guides in this language. Gives the articles a link from the
 * homepage, so crawlers (and visitors) reach them without the sitemap.
 */
export async function ArticlesSection({ locale, content }: SectionProps) {
  const articles = (await getPublishedArticles())
    .filter(
      (article) =>
        !article.seo.noindex && getArticleLocales(article).includes(locale),
    )
    .sort((a, b) =>
      (b.updatedAt ?? b.publishedAt).localeCompare(
        a.updatedAt ?? a.publishedAt,
      ),
    )
    .slice(0, SHOWN);
  if (articles.length === 0) return null;
  const nav = await getTranslations({ locale, namespace: "nav" });

  return (
    <Section>
      <Container size="wide">
        <Reveal>
          <SectionHeading
            eyebrow={getLocalized(content.text.articlesEyebrow, locale)}
            title={getLocalized(content.text.articlesTitle, locale)}
            lead={getLocalized(content.text.articlesLead, locale)}
          />
        </Reveal>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {articles.map((article) => (
            <li key={article.id}>
              <Link
                href={{
                  pathname: "/artiklar/[slug]",
                  params: { slug: getArticleSlug(locale, article) },
                }}
                className="group border-border bg-card hover:ring-primary/30 focus-visible:ring-ring flex h-full flex-col gap-2 rounded-2xl border p-6 shadow-sm ring-1 ring-transparent transition-all duration-200 ease-(--ease-standard) hover:-translate-y-1 hover:shadow-md focus-visible:ring-2 focus-visible:outline-none"
              >
                <h3 className="group-hover:text-primary text-lg font-semibold text-balance">
                  {getLocalized(article.title, locale)}
                </h3>
                <p className="text-muted-foreground text-body line-clamp-3">
                  {getLocalized(article.excerpt, locale)}
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <Link
            href="/artiklar"
            className="text-primary group/all inline-flex min-h-11 items-center gap-1.5 font-semibold hover:underline"
          >
            {nav("insights")}
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform group-hover/all:translate-x-0.5 rtl:rotate-180 rtl:group-hover/all:-translate-x-0.5"
            />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
