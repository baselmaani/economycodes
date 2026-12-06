import { describe, expect, it } from "vitest";

import { articles } from "@/content/articles/meta";
import { business } from "@/content/business";
import { locations } from "@/content/locations";
import { hadi } from "@/content/people";
import { services } from "@/content/services";
import { legacyRedirects } from "@/config/legacy-redirects";
import { serviceRedirects } from "@/config/service-redirects";
import { siteUrl } from "@/lib/site";
import { buildArticleJsonLd } from "@/lib/structured-data/article";
import { PERSON_ID } from "@/lib/structured-data/ids";
import { buildSiteGraphJsonLd } from "@/lib/structured-data/organization";
import {
  buildServiceCatalogJsonLd,
  buildServiceJsonLd,
} from "@/lib/structured-data/service";
import { buildSoftwareApplicationJsonLd } from "@/lib/structured-data/software";

const url = `${siteUrl}/tjanster/bokforing`;

describe("Service JSON-LD", () => {
  it("only uses properties schema.org defines for Service", () => {
    const service = buildServiceJsonLd(services.bookkeeping, "sv", url);
    const catalog = buildServiceCatalogJsonLd({
      name: "Redovisning",
      serviceType: "Redovisning",
      description: "…",
      url,
      entries: [],
    });
    for (const node of [service, catalog]) {
      expect(node).not.toHaveProperty("inLanguage");
      expect(node).not.toHaveProperty("availableLanguage");
      expect(node.availableChannel.availableLanguage).toEqual([
        "sv",
        "en",
        "ar",
      ]);
    }
  });
});

describe("SoftwareApplication JSON-LD", () => {
  it("has no Service-only properties", () => {
    const node = buildSoftwareApplicationJsonLd({
      locale: "sv",
      name: "Economy Codes",
      description: "…",
      url,
      features: [],
    });
    expect(node).not.toHaveProperty("areaServed");
    expect(node).not.toHaveProperty("availableLanguage");
  });
});

describe("site graph", () => {
  const graph = buildSiteGraphJsonLd({
    business,
    locations,
    description: "…",
    person: hadi,
    locale: "sv",
    profileUrl: `${siteUrl}/om-hadi`,
  })["@graph"];

  it("defines the person the organization and articles point at", () => {
    const [organization, , person] = graph;
    expect(person).toMatchObject({ "@type": "Person", "@id": PERSON_ID });
    expect(organization).toMatchObject({ employee: { "@id": PERSON_ID } });
  });

  it("uses the home page's canonical URL and one node per office", () => {
    const [organization, website] = graph;
    expect(organization).toMatchObject({ url: `${siteUrl}/` });
    expect(website).toMatchObject({ url: `${siteUrl}/` });
    expect((organization as { department: unknown[] }).department).toHaveLength(
      locations.length,
    );
  });
});

describe("Article JSON-LD", () => {
  const withSources = articles.find((article) => article.sources?.length)!;
  const node = buildArticleJsonLd(
    withSources,
    hadi,
    "sv",
    `${siteUrl}/artiklar/${withSources.slug.sv}`,
    `${siteUrl}/om-hadi`,
    `${siteUrl}/og.png`,
  );

  it("cites the article's official sources", () => {
    expect(node.citation).toHaveLength(withSources.sources!.length);
    for (const source of withSources.sources!) {
      expect(source.url).toMatch(/^https:\/\//);
    }
  });

  it("falls back to the sharing image when there is no cover image", () => {
    expect(node.image).toBe(`${siteUrl}/og.png`);
    expect(node.author).toMatchObject({ "@id": PERSON_ID });
  });
});

describe("redirect sources", () => {
  // Regression: a raw Arabic source never matched a (percent-encoded) request.
  it("are percent-encoded ASCII", () => {
    for (const redirect of [...legacyRedirects, ...serviceRedirects]) {
      expect(redirect.source, redirect.source).toMatch(/^[\x20-\x7E]+$/);
      expect(redirect.destination, redirect.source).toMatch(/^[\x20-\x7E]+$/);
    }
  });
});
