import { routing, type AppLocale } from "@/i18n/routing";
import type { ArticleMeta } from "@/content/articles/types";

/** Same defensive decoding as lib/service-lookup.ts (Arabic slugs can arrive percent-encoded). */
function decodeSlug(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function slugFor(locale: AppLocale, article: ArticleMeta): string {
  return article.slug[locale] ?? article.slug.sv;
}

/** The article whose slug in `locale` is `slugParam` (possibly percent-encoded). */
export function findArticleBySlug<T extends ArticleMeta>(
  articles: readonly T[],
  locale: AppLocale,
  slugParam: string,
): T | undefined {
  const decoded = decodeSlug(slugParam);
  return articles.find((article) => slugFor(locale, article) === decoded);
}

/**
 * The article whose slug in any locale is `slugParam`. Lets a URL that
 * carries another language's slug (old language-switcher links, hand-edited
 * URLs) be redirected to the right translation instead of 404ing.
 */
export function findArticleBySlugInAnyLocale<T extends ArticleMeta>(
  articles: readonly T[],
  slugParam: string,
): T | undefined {
  const decoded = decodeSlug(slugParam);
  return articles.find((article) =>
    routing.locales.some((locale) => slugFor(locale, article) === decoded),
  );
}
