import { describe, expect, it, vi } from "vitest";

vi.mock("@/i18n/navigation", async () => import("./helpers/navigation-mock"));

import { articles } from "@/content/articles/meta";
import type { ArticleMeta } from "@/content/articles/types";
import { locationPages } from "@/content/location-pages";
import { services } from "@/content/services";
import { routing } from "@/i18n/routing";
import {
  getAbsoluteUrl,
  getAlternateLinks,
  getArticleAlternateLinks,
  getLocationAlternateLinks,
  getServiceAlternateLinks,
} from "@/lib/routes";
import { buildMetadata } from "@/lib/seo/metadata";
import { siteUrl } from "@/lib/site";

const translated = articles[0];
const svOnly: ArticleMeta = {
  ...translated,
  id: "sv-only",
  slug: { sv: "bara-svenska" },
  title: { sv: "Bara på svenska" },
  excerpt: { sv: "Finns inte översatt." },
};

describe("static page URLs", () => {
  it("serves Swedish unprefixed and the other languages under their prefix", () => {
    expect(getAbsoluteUrl("/", "sv")).toBe(`${siteUrl}/`);
    expect(getAbsoluteUrl("/", "en")).toBe(`${siteUrl}/en`);
    expect(getAbsoluteUrl("/tjanster", "en")).toBe(`${siteUrl}/en/services`);
    expect(decodeURI(getAbsoluteUrl("/tjanster", "ar"))).toBe(
      `${siteUrl}/ar/الخدمات`,
    );
  });

  it("points x-default at the Swedish URL", () => {
    const links = getAlternateLinks("/kontakt");
    expect(Object.keys(links).sort()).toEqual(["ar", "en", "sv", "x-default"]);
    expect(links["x-default"]).toBe(links.sv);
  });
});

describe("detail page alternates", () => {
  it("uses each language's own slug for a service", () => {
    const links = getServiceAlternateLinks(services.bookkeeping);
    expect(links.sv).toBe(`${siteUrl}/tjanster/bokforing`);
    expect(links.en).toBe(`${siteUrl}/en/services/bookkeeping`);
    expect(links["x-default"]).toBe(links.sv);
  });

  it("uses each language's own slug for an office", () => {
    const links = getLocationAlternateLinks(locationPages[0]);
    for (const locale of routing.locales) {
      expect(decodeURI(links[locale])).toContain(
        locationPages[0].slug[locale]!,
      );
    }
  });

  // Regression: /en/insights/<Swedish slug> was advertised and 404ed.
  it("never puts the Swedish slug under another language for a translated article", () => {
    const links = getArticleAlternateLinks(translated);
    expect(links.sv).toBe(`${siteUrl}/artiklar/${translated.slug.sv}`);
    expect(links.en).toBe(`${siteUrl}/en/insights/${translated.slug.en}`);
    expect(links.en).not.toContain(translated.slug.sv);
    expect(decodeURI(links.ar!)).toBe(
      `${siteUrl}/ar/مقالات/${translated.slug.ar}`,
    );
  });

  it("lists only the languages an article is translated into", () => {
    const links = getArticleAlternateLinks(svOnly);
    expect(Object.keys(links).sort()).toEqual(["sv", "x-default"]);
  });
});

describe("buildMetadata", () => {
  const base = { title: "T", description: "D" };

  it("canonicalises each language to itself with reciprocal hreflang", () => {
    const alternates = getServiceAlternateLinks(services.bookkeeping);
    for (const locale of routing.locales) {
      const meta = buildMetadata({ ...base, locale, alternates });
      expect(meta.alternates?.canonical).toBe(alternates[locale]);
      expect(meta.alternates?.languages).toEqual(alternates);
      expect(meta.openGraph?.url).toBe(alternates[locale]);
    }
  });

  it("emits no hreflang for a language the page isn't translated into", () => {
    const alternates = getArticleAlternateLinks(svOnly);
    const meta = buildMetadata({ ...base, locale: "sv", alternates });
    expect(meta.alternates?.languages).toEqual({
      sv: alternates.sv,
      "x-default": alternates.sv,
    });
    expect(meta.openGraph).toMatchObject({ alternateLocale: [] });
  });

  it("marks a noindexed page", () => {
    const meta = buildMetadata({
      ...base,
      locale: "sv",
      alternates: getAlternateLinks("/kontakt"),
      noindex: true,
    });
    expect(meta.robots).toEqual({
      index: false,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    });
  });
});
