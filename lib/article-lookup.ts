import { routing, type AppLocale } from "@/i18n/routing";
import type { ArticleMeta } from "@/content/articles/types";
import type { Localized } from "@/content/types";
import { getLocalized } from "@/lib/i18n-content";
import { decodeSlug } from "@/lib/slug";

/**
 * Pure article lookup, free of next-intl navigation imports so it can be unit
 * tested under Vitest (see lib/service-lookup.ts).
 */

/** An article as stored: the body is absent on bare metadata. */
type TranslatableArticle = ArticleMeta & { body?: Localized<unknown[]> };

/** The article's slug in `locale`; a translation without its own slug reuses the Swedish one. */
export function getArticleSlug(
  locale: AppLocale,
  article: ArticleMeta,
): string {
  return getLocalized(article.slug, locale);
}

/**
 * The languages an article actually exists in. Swedish always does; English
 * and Arabic only when the title, excerpt and body are all translated (the
 * excerpt is the meta description, which would otherwise fall back to
 * Swedish). A
 * language without a translation has no page, so it must stay out of the
 * sitemap, hreflang and the language switcher instead of serving the Swedish
 * text under another language's URL.
 */
export function getArticleLocales(article: TranslatableArticle): AppLocale[] {
  return routing.locales.filter((locale) => {
    if (locale === routing.defaultLocale) return true;
    if (!article.title[locale]?.trim()) return false;
    if (!article.excerpt[locale]?.trim()) return false;
    return !article.body || Boolean(article.body[locale]?.length);
  });
}

/** The article whose slug in `locale` is `slugParam` (possibly percent-encoded), if it exists in that language. */
export function findArticleBySlug<T extends TranslatableArticle>(
  articles: readonly T[],
  locale: AppLocale,
  slugParam: string,
): T | undefined {
  const decoded = decodeSlug(slugParam);
  return articles.find(
    (article) =>
      getArticleSlug(locale, article) === decoded &&
      getArticleLocales(article).includes(locale),
  );
}

/**
 * The article whose slug in any locale is `slugParam`. Lets a URL that
 * carries another language's slug (old language-switcher links, hand-edited
 * URLs) be redirected to the right translation instead of 404ing.
 */
export function findArticleBySlugInAnyLocale<T extends TranslatableArticle>(
  articles: readonly T[],
  slugParam: string,
): T | undefined {
  const decoded = decodeSlug(slugParam);
  return articles.find((article) =>
    routing.locales.some(
      (locale) => getArticleSlug(locale, article) === decoded,
    ),
  );
}
