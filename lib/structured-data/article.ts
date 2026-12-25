import type { AppLocale } from "@/i18n/routing";
import { SHOW_SOURCES } from "@/content/display";
import type { ArticleMeta } from "@/content/articles/types";
import type { ContentBlock, PersonProfile } from "@/content/types";
import { getLocalized } from "@/lib/i18n-content";
import { toPlainText } from "@/lib/content/inline";
import {
  PERSON_ID,
  articleId,
  orgRef,
  primaryImageId,
  serviceId,
} from "@/lib/structured-data/ids";
import { buildImageJsonLd, localizedImage } from "@/lib/structured-data/image";
import type { LinkedTerm } from "@/lib/structured-data/linked-pages";

function blockText(block: ContentBlock): string {
  switch (block.type) {
    case "list":
      return block.items.join(" ");
    case "table":
      return [block.caption ?? "", ...block.head, ...block.rows.flat()].join(
        " ",
      );
    default:
      return block.text;
  }
}

/** Words in the article body as readers see it (link targets don't count). */
export function countWords(blocks: readonly ContentBlock[]): number {
  return toPlainText(blocks.map(blockText).join(" "))
    .split(/\s+/)
    .filter(Boolean).length;
}

export interface ArticleJsonLdOptions {
  article: ArticleMeta;
  author: PersonProfile;
  locale: AppLocale;
  url: string;
  authorUrl: string;
  /** The page's social-sharing image, used when the article has no cover image. */
  fallbackImage?: string;
  /** The article index in `locale`. */
  index: { url: string; name: string };
  /** The services linked under the article. */
  relatedServices: { url: string; name: string }[];
  /** The glossary terms the text links to. */
  terms?: LinkedTerm[];
  body?: readonly ContentBlock[];
}

export function buildArticleJsonLd({
  article,
  author,
  locale,
  url,
  authorUrl,
  fallbackImage,
  index,
  relatedServices,
  terms = [],
  body = [],
}: ArticleJsonLdOptions) {
  const cover = localizedImage(article.coverImage, locale);
  const image = cover
    ? buildImageJsonLd(cover, primaryImageId(url))
    : fallbackImage;
  const wordCount = countWords(body);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": articleId(url),
    headline: getLocalized(article.title, locale),
    description: getLocalized(article.excerpt, locale),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    inLanguage: locale,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    isPartOf: {
      "@type": "CollectionPage",
      "@id": index.url,
      url: index.url,
      name: index.name,
    },
    ...(image && { image }),
    ...(wordCount > 0 && { wordCount }),
    ...(relatedServices.length > 0 && {
      about: relatedServices.map((service) => ({
        "@type": "Service",
        "@id": serviceId(service.url),
        name: service.name,
        url: service.url,
      })),
    }),
    ...(terms.length > 0 && {
      mentions: terms.map((term) => ({
        "@type": "DefinedTerm",
        "@id": term.url,
        name: term.name,
        url: term.url,
      })),
    }),
    author: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: author.name,
      url: authorUrl,
    },
    publisher: orgRef,
    // Only while the article lists them under its text.
    ...(SHOW_SOURCES &&
      article.sources?.length && {
        citation: article.sources.map((source) => ({
          "@type": "WebPage",
          name: source.label,
          url: source.url,
        })),
      }),
  };
}
