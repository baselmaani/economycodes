import { describe, expect, it } from "vitest";

import {
  MERGED_ARTICLES,
  articleRedirects,
  isMergedArticle,
} from "@/config/article-redirects";
import { serviceRedirects } from "@/config/service-redirects";
import { legacyRedirects } from "@/config/legacy-redirects";

describe("article redirects", () => {
  it("sends every slug, under every language, to the owning page in that language", () => {
    const bySource = new Map(
      articleRedirects.map((r) => [
        decodeURI(r.source),
        decodeURI(r.destination),
      ]),
    );
    expect(bySource.get("/artiklar/boka-redovisningskonsult-pa-arabiska")).toBe(
      "/tjanster/arabisk-redovisningskonsult-i-sverige",
    );
    expect(
      bySource.get("/en/insights/book-arabic-accounting-consultation-sweden"),
    ).toMatch(/^\/en\/services\/[a-z-]+$/);
    expect(
      bySource.get("/ar/مقالات/حجز-استشارة-محاسبية-بالعربية-في-السويد"),
    ).toMatch(/^\/ar\/الخدمات\//);
    // A Swedish slug under the English route still lands in English.
    expect(
      bySource.get("/en/insights/hjalp-registrera-foretag-sverige"),
    ).toMatch(/^\/en\/services\//);
    expect(articleRedirects).toHaveLength(MERGED_ARTICLES.length * 3 * 3);
  });

  it("sends sources and destinations percent-encoded", () => {
    for (const { source, destination } of articleRedirects) {
      expect(source).toMatch(/^[\x21-\x7e]+$/);
      expect(destination).toMatch(/^[\x21-\x7e]+$/);
    }
  });

  it("never overlaps another redirect or points at itself", () => {
    const others = new Set(
      [...legacyRedirects, ...serviceRedirects].map((r) => r.source),
    );
    for (const { source, destination } of articleRedirects) {
      expect(others.has(source), source).toBe(false);
      expect(source).not.toBe(destination);
    }
  });

  it("recognises a merged article by any of its slugs", () => {
    expect(
      isMergedArticle({ slug: { sv: "hjalp-registrera-foretag-sverige" } }),
    ).toBe(true);
    expect(
      isMergedArticle({
        slug: { sv: "x", ar: "حجز-استشارة-محاسبية-بالعربية-في-السويد" },
      }),
    ).toBe(true);
    expect(
      isMergedArticle({ slug: { sv: "redovisning-i-sverige-guide" } }),
    ).toBe(false);
  });
});
