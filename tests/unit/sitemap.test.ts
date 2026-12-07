import { describe, expect, it, vi } from "vitest";

import { articles as staticArticles } from "@/content/articles/meta";
import { articleBodies } from "@/content/articles/body";

const svOnly = {
  ...staticArticles[0],
  id: "sv-only",
  slug: { sv: "bara-svenska" },
  title: { sv: "Bara på svenska" },
  excerpt: { sv: "Finns inte översatt." },
  body: { sv: [{ type: "paragraph", text: "Text." }] },
  seo: {},
};
const hidden = {
  ...staticArticles[1],
  body: articleBodies[staticArticles[1].id],
  seo: { noindex: true },
};

vi.mock("@/i18n/navigation", async () => import("./helpers/navigation-mock"));
vi.mock("@/lib/cms/content", () => ({
  getPageContent: async (key: string) => ({
    seo: { noindex: key === "villkor" },
    // Saved in the dashboard after its code date; "om-hadi" before it.
    modifiedAt: {
      kontakt: "2027-01-15T09:30:00.000Z",
      "om-hadi": "2020-01-01T00:00:00.000Z",
    }[key],
  }),
  getPublishedArticles: async () => [
    ...staticArticles
      .filter((meta) => meta.id !== hidden.id)
      .map((meta) => ({ ...meta, body: articleBodies[meta.id], seo: {} })),
    svOnly,
    hidden,
  ],
}));

import sitemap from "@/app/sitemap";
import { siteUrl } from "@/lib/site";

describe("sitemap", () => {
  it("lists every URL once, each among its own hreflang alternates", async () => {
    const entries = await sitemap();
    const urls = entries.map((entry) => entry.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const entry of entries) {
      const languages = Object.values(entry.alternates?.languages ?? {});
      expect(languages, entry.url).toContain(entry.url);
      expect(entry.url.startsWith(`${siteUrl}/`), entry.url).toBe(true);
    }
  });

  // Regression: Swedish article slugs must never appear under /en or /ar.
  it("uses each language's own slug for articles", async () => {
    const urls = (await sitemap()).map((entry) => entry.url);
    for (const article of staticArticles) {
      if (article.id === hidden.id) continue;
      expect(urls).toContain(`${siteUrl}/artiklar/${article.slug.sv}`);
      expect(urls).toContain(`${siteUrl}/en/insights/${article.slug.en}`);
      expect(urls).not.toContain(`${siteUrl}/en/insights/${article.slug.sv}`);
    }
  });

  it("lists an untranslated article in Swedish only", async () => {
    const entries = (await sitemap()).filter((entry) =>
      entry.url.includes("bara-svenska"),
    );
    expect(entries.map((entry) => entry.url)).toEqual([
      `${siteUrl}/artiklar/bara-svenska`,
    ]);
    expect(Object.keys(entries[0].alternates?.languages ?? {}).sort()).toEqual([
      "sv",
      "x-default",
    ]);
  });

  it("dates a page by its code or its last dashboard save, whichever is later", async () => {
    const entries = await sitemap();
    const dateOf = (url: string) =>
      entries.find((entry) => entry.url === url)?.lastModified;
    expect(dateOf(`${siteUrl}/kontakt`)).toBe("2027-01-15T09:30:00.000Z");
    expect(dateOf(`${siteUrl}/en/contact`)).toBe("2027-01-15T09:30:00.000Z");
    const about = dateOf(`${siteUrl}/om-hadi`);
    expect(about).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(Date.parse(String(about))).toBeGreaterThan(Date.parse("2020-01-01"));
  });

  it("leaves out pages and articles set to noindex", async () => {
    const urls = (await sitemap()).map((entry) => entry.url);
    expect(urls).not.toContain(`${siteUrl}/villkor`);
    expect(urls).not.toContain(`${siteUrl}/artiklar/${hidden.slug.sv}`);
    expect(urls).toContain(`${siteUrl}/kontakt`);
  });
});
