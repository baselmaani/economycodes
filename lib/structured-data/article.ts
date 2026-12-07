import type { AppLocale } from "@/i18n/routing";
import type { ArticleMeta } from "@/content/articles/types";
import type { PersonProfile } from "@/content/types";
import { getLocalized } from "@/lib/i18n-content";
import { absoluteUrl } from "@/lib/site";
import { PERSON_ID, orgRef } from "@/lib/structured-data/ids";

export function buildArticleJsonLd(
  article: ArticleMeta,
  author: PersonProfile,
  locale: AppLocale,
  url: string,
  authorUrl: string,
  /** The page's social-sharing image, used when the article has no cover image. */
  fallbackImage?: string,
) {
  const image = article.coverImage
    ? absoluteUrl(article.coverImage.src)
    : fallbackImage;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: getLocalized(article.title, locale),
    description: getLocalized(article.excerpt, locale),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    inLanguage: locale,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(image && { image }),
    author: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: author.name,
      url: authorUrl,
    },
    publisher: orgRef,
    // The sources listed under the article text.
    ...(article.sources?.length && {
      citation: article.sources.map((source) => ({
        "@type": "WebPage",
        name: source.label,
        url: source.url,
      })),
    }),
  };
}
