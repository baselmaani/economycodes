import { describe, expect, it } from "vitest";

import { articles } from "@/content/articles/meta";
import { business } from "@/content/business";
import { locations } from "@/content/locations";
import { hadi } from "@/content/people";
import { services } from "@/content/services";
import { legacyRedirects } from "@/config/legacy-redirects";
import { serviceRedirects } from "@/config/service-redirects";
import { siteUrl } from "@/lib/site";
import { faqs } from "@/content/faqs";
import type { Faq } from "@/content/types";
import { buildArticleJsonLd } from "@/lib/structured-data/article";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data/breadcrumb";
import {
  buildFaqJsonLd,
  faqOwner,
  faqsToMarkUp,
} from "@/lib/structured-data/faq";
import { PERSON_ID } from "@/lib/structured-data/ids";
import {
  buildSiteGraphJsonLd,
  officeId,
} from "@/lib/structured-data/organization";
import { buildWebPageJsonLd } from "@/lib/structured-data/webpage";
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

describe("organization and offices", () => {
  const [organization] = buildSiteGraphJsonLd({
    business: { ...business, orgNumber: "559000-0000", vatNumber: undefined },
    locations,
    description: "…",
    person: hadi,
    locale: "sv",
    profileUrl: `${siteUrl}/om-hadi`,
  })["@graph"] as Record<string, unknown>[];

  it("is one Organization whose offices each have a single address", () => {
    expect(organization["@type"]).toBe("Organization");
    expect(organization).not.toHaveProperty("address");
    for (const office of organization.department as Record<string, unknown>[]) {
      expect(office["@type"]).toBe("AccountingService");
      expect(office.address).toMatchObject({ "@type": "PostalAddress" });
      expect(office["@id"]).toBe(
        officeId(String(office["@id"]).split("#office-")[1]),
      );
    }
  });

  it("names the org number only once it is set", () => {
    expect(organization.taxID).toBe("559000-0000");
    expect(organization).not.toHaveProperty("vatID");
  });
});

describe("FAQPage ownership", () => {
  const faq = (scope: Faq["scope"]) => ({
    scope,
    question: { sv: "Fråga?" },
    answer: { sv: "Svar." },
  });

  it("marks a shared question up only on the page that owns it", () => {
    const global = faq("global");
    const service = faq({ serviceKey: "payroll" });
    expect(faqOwner(global.scope)).toBe("home");
    expect(faqOwner(service.scope)).toBe("service:payroll");
    expect(faqsToMarkUp([global, service], "home")).toEqual([global]);
    expect(faqsToMarkUp([global, service], "tjanster")).toEqual([]);
    expect(buildFaqJsonLd([global, service], "sv", "tjanster")).toBeNull();
  });

  it("always marks up a page's own questions", () => {
    const own = { question: { sv: "Var?" }, answer: { sv: "Här." } };
    expect(faqsToMarkUp([own], "location:trollhattan")).toEqual([own]);
  });

  it("gives every coded FAQ exactly one owner that renders it", () => {
    for (const item of faqs) {
      const owner = faqOwner(item.scope);
      if (owner.startsWith("service:")) {
        expect(services, owner).toHaveProperty(owner.slice("service:".length));
      } else {
        expect(["home", "digital-marknadsforing"], item.id).toContain(owner);
      }
    }
  });
});

describe("WebPage JSON-LD", () => {
  it("points at the breadcrumb list and main entity by @id", () => {
    const page = buildWebPageJsonLd({
      url,
      name: "Bokföring",
      locale: "sv",
      breadcrumb: true,
      mainEntity: `${url}#service`,
      lastReviewed: "2026-12-01",
    });
    const crumbs = buildBreadcrumbJsonLd([
      { name: "Hem", url: `${siteUrl}/` },
      { name: "Bokföring", url },
    ]);
    expect(page["@id"]).toBe(url);
    expect(page.breadcrumb).toEqual({ "@id": crumbs["@id"] });
    expect(page.mainEntity).toEqual({
      "@id": buildServiceJsonLd(services.bookkeeping, "sv", url)["@id"],
    });
    expect(page.reviewedBy).toEqual({ "@id": PERSON_ID });
  });

  it("lists catalog offers by the services' own @id, without a position", () => {
    const catalog = buildServiceCatalogJsonLd({
      name: "Redovisning",
      serviceType: "Redovisning",
      description: "…",
      url: `${siteUrl}/tjanster`,
      entries: [{ name: "Bokföring", description: "…", url }],
    });
    const [offer] = catalog.hasOfferCatalog.itemListElement;
    expect(offer).not.toHaveProperty("position");
    expect(offer.itemOffered["@id"]).toBe(`${url}#service`);
  });
});
