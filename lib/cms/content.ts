import "server-only";

import { cache } from "react";
import { unstable_cache } from "next/cache";
import { desc, eq } from "drizzle-orm";

import type { AppLocale } from "@/i18n/routing";
import type { ArticleMeta } from "@/content/articles/types";
import type { ContentBlock, Localized, Service } from "@/content/types";
import { isMergedArticle } from "@/config/article-redirects";
import { articles as staticArticles } from "@/content/articles/meta";
import { articleBodies } from "@/content/articles/body";
import {
  articlesTable,
  getDb,
  hasDatabase,
  pageOverridesTable,
  type ArticleRow,
} from "@/lib/db";
import {
  findArticleBySlug,
  findArticleBySlugInAnyLocale,
} from "@/lib/article-lookup";
import { getPageDef, servicePageKey } from "@/lib/cms/pages";
import { resolvePage, type ResolvedPage } from "@/lib/cms/resolve";
import type {
  ArticleStatus,
  PageOverrideData,
  SeoFields,
} from "@/lib/cms/schemas";
import {
  overviewContent,
  subpageContent,
  type SoftwareOverviewContent,
} from "@/lib/cms/software-content";
import { softwarePages } from "@/content/software";
import {
  softwareSubpages,
  type SoftwareSubpageContent,
} from "@/content/software-pages";

/** Cache tags invalidated by the admin server actions (see app/admin). */
export const CMS_TAGS = {
  articles: "cms:articles",
  page: (key: string) => `cms:page:${key}`,
  media: "cms:media",
} as const;

export interface CmsArticle extends ArticleMeta {
  status: ArticleStatus;
  body: Localized<ContentBlock[]>;
  seo: SeoFields;
}

export function rowToArticle(row: ArticleRow): CmsArticle {
  return {
    id: row.id,
    status: row.status,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    body: row.body,
    coverImage: row.coverImage ?? undefined,
    faqIds: row.faqIds,
    seo: row.seo ?? {},
    publishedAt: row.publishedAt,
    updatedAt: row.updatedAt ?? undefined,
    authorId: "hadi-almaani",
  };
}

/**
 * Sources aren't a dashboard field yet: an article seeded from
 * content/articles keeps the ones listed there, matched by id. Applied
 * outside the data cache, so a deploy that edits them shows up without an
 * article having to be re-saved.
 */
function withStaticSources(article: CmsArticle): CmsArticle {
  const sources = staticArticles.find(
    (meta) => meta.id === article.id,
  )?.sources;
  return sources ? { ...article, sources } : article;
}

/** The content/articles/* files, used as-is when no database is configured. */
export function getStaticArticles(): CmsArticle[] {
  return staticArticles.map((meta) => ({
    ...meta,
    status: "published",
    body: articleBodies[meta.id] ?? { sv: [] },
    seo: {},
  }));
}

const loadPublishedArticles = unstable_cache(
  async (): Promise<CmsArticle[]> => {
    const rows = await getDb()
      .select()
      .from(articlesTable)
      .where(eq(articlesTable.status, "published"))
      .orderBy(desc(articlesTable.publishedAt), desc(articlesTable.createdAt));
    return rows.map(rowToArticle);
  },
  ["cms-published-articles"],
  { tags: [CMS_TAGS.articles] },
);

/**
 * Published articles, newest first. Articles merged into another page
 * (config/article-redirects.ts) are left out: their URLs redirect.
 */
export const getPublishedArticles = cache(async (): Promise<CmsArticle[]> =>
  (hasDatabase
    ? (await loadPublishedArticles()).map(withStaticSources)
    : getStaticArticles()
  ).filter((article) => !isMergedArticle(article)),
);

export async function getArticleBySlug(
  locale: AppLocale,
  slugParam: string,
): Promise<CmsArticle | undefined> {
  return findArticleBySlug(await getPublishedArticles(), locale, slugParam);
}

/** Published article whose slug in any locale is `slugParam`. */
export async function getArticleBySlugInAnyLocale(
  slugParam: string,
): Promise<CmsArticle | undefined> {
  return findArticleBySlugInAnyLocale(await getPublishedArticles(), slugParam);
}

/**
 * A page's editable content: registry defaults (content/*) merged with the
 * dashboard override. Each key is cached under its own tag so saving one
 * page doesn't invalidate the others.
 */
export const getPageContent = cache(
  async (key: string): Promise<ResolvedPage> => {
    const def = getPageDef(key);
    if (!def) throw new Error(`Unknown CMS page key: ${key}`);
    if (!hasDatabase) return resolvePage(def, null);

    const override = await unstable_cache(
      async (): Promise<{
        data: PageOverrideData;
        modifiedAt: string;
      } | null> => {
        const [row] = await getDb()
          .select({
            data: pageOverridesTable.data,
            modifiedAt: pageOverridesTable.modifiedAt,
          })
          .from(pageOverridesTable)
          .where(eq(pageOverridesTable.key, key));
        // The cache stores JSON, so the date travels as an ISO string.
        return row
          ? { data: row.data, modifiedAt: row.modifiedAt.toISOString() }
          : null;
      },
      // v2: the cached value gained modifiedAt.
      ["cms-page-v2", key],
      { tags: [CMS_TAGS.page(key)] },
    )();
    return {
      ...resolvePage(def, override?.data),
      modifiedAt: override?.modifiedAt,
    };
  },
);

export interface CmsService extends Service {
  /** H1 on the service page (the keyword-led title, not the bare name). */
  heading: Localized<string>;
}

/**
 * A service with its dashboard edits applied. Name and slug stay in code
 * (navigation, forms and URLs depend on them); heroImage is only set when
 * one was picked in the dashboard, so pages without one keep the icon panel.
 */
export async function getServiceContent(service: Service): Promise<CmsService> {
  const { text, lists, blocks, images } = await getPageContent(
    servicePageKey(service.key),
  );
  return {
    ...service,
    heading: text.heading,
    summary: text.summary,
    teaser: text.teaser,
    whoItsFor: lists.whoItsFor,
    whatsIncluded: lists.whatsIncluded,
    process: lists.process,
    whatToPrepare: lists.whatToPrepare,
    body: blocks.body,
    heroImage: images.heroImage,
  };
}

/** A /bokforingsprogram subpage's copy with dashboard edits applied. */
export async function getSoftwareSubpageContent(
  key: keyof typeof softwareSubpages,
): Promise<SoftwareSubpageContent> {
  const cms = await getPageContent(softwarePages[key].cmsKey);
  return subpageContent(softwareSubpages[key], cms);
}

/** The /bokforingsprogram overview copy with dashboard edits applied. */
export async function getSoftwareOverviewContent(): Promise<SoftwareOverviewContent> {
  return overviewContent(await getPageContent(softwarePages.overview.cmsKey));
}
