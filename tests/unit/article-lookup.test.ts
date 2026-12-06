import { describe, expect, it } from "vitest";

import {
  findArticleBySlug,
  findArticleBySlugInAnyLocale,
  getArticleLocales,
} from "@/lib/article-lookup";
import { articles } from "@/content/articles/meta";
import type { ArticleMeta } from "@/content/articles/types";

const article: ArticleMeta = {
  ...articles[0],
  id: "year-end-accounts-annual-report-help-sweden",
  slug: {
    sv: "hjalp-bokslut-arsredovisning-aktiebolag",
    en: "year-end-accounts-annual-report-help-sweden",
    ar: "مساعدة-الحسابات-الختامية-والتقرير-السنوي",
  },
};
const svOnly: ArticleMeta = {
  ...articles[0],
  id: "sv-only",
  slug: { sv: "bara-svenska" },
};
const list = [article, svOnly];

describe("findArticleBySlug", () => {
  it("matches only the requested locale's slug", () => {
    expect(findArticleBySlug(list, "en", article.slug.en!)).toBe(article);
    expect(findArticleBySlug(list, "en", article.slug.sv)).toBeUndefined();
  });

  it("falls back to the sv slug when a locale has none", () => {
    expect(findArticleBySlug(list, "ar", "bara-svenska")).toBe(svOnly);
  });

  it("decodes a percent-encoded ar slug", () => {
    expect(
      findArticleBySlug(list, "ar", encodeURIComponent(article.slug.ar!)),
    ).toBe(article);
  });

  it("round-trips every static article in every locale", () => {
    for (const meta of articles) {
      for (const locale of ["sv", "en", "ar"] as const) {
        const slug = meta.slug[locale] ?? meta.slug.sv;
        expect(findArticleBySlug(articles, locale, slug)?.id).toBe(meta.id);
      }
    }
  });
});

describe("findArticleBySlugInAnyLocale", () => {
  it("finds the article from any language's slug", () => {
    expect(findArticleBySlugInAnyLocale(list, article.slug.sv)).toBe(article);
    expect(findArticleBySlugInAnyLocale(list, article.slug.en!)).toBe(article);
    expect(
      findArticleBySlugInAnyLocale(list, encodeURIComponent(article.slug.ar!)),
    ).toBe(article);
  });

  it("returns undefined for an unknown slug", () => {
    expect(
      findArticleBySlugInAnyLocale(list, "not-a-real-slug"),
    ).toBeUndefined();
  });
});

describe("getArticleLocales", () => {
  const body = [{ type: "paragraph", text: "Text." }];

  it("lists every language of a fully translated article", () => {
    expect(getArticleLocales(article)).toEqual(["sv", "en", "ar"]);
  });

  it("leaves out a language without a translated title or body", () => {
    const noTitle = { ...article, title: { sv: "Titel", en: " " } };
    expect(getArticleLocales(noTitle)).toEqual(["sv"]);

    const noArBody = { ...article, body: { sv: body, en: body, ar: [] } };
    expect(getArticleLocales(noArBody)).toEqual(["sv", "en"]);
  });

  it("gives an untranslated article no page under another language", () => {
    const untranslated = { ...svOnly, title: { sv: "Bara svenska" } };
    expect(
      findArticleBySlug([untranslated], "en", "bara-svenska"),
    ).toBeUndefined();
    expect(findArticleBySlug([untranslated], "sv", "bara-svenska")).toBe(
      untranslated,
    );
  });
});
