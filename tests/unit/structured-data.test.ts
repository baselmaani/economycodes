import { describe, expect, it } from "vitest";

import { SHOW_SOURCES } from "@/content/display";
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
import { buildItemListJsonLd } from "@/lib/structured-data/collection";
import { PERSON_ID, SOFTWARE_ID } from "@/lib/structured-data/ids";
import {
  linkedPageUrls,
  linkedTerms,
} from "@/lib/structured-data/linked-pages";
import { parseOpeningHours } from "@/lib/structured-data/opening-hours";
import { serializeJsonLd } from "@/lib/structured-data/serialize";
import {
  buildSiteGraphJsonLd,
  officeId,
} from "@/lib/structured-data/organization";
import { buildWebPageJsonLd } from "@/lib/structured-data/webpage";
import {
  buildServiceCatalogJsonLd,
  buildServiceJsonLd,
} from "@/lib/structured-data/service";
import {
  buildSoftwareApplicationJsonLd,
  buildSoftwareRef,
} from "@/lib/structured-data/software";
import { jsonLdProblems } from "../helpers/json-ld";

const url = `${siteUrl}/tjanster/bokforing`;

const graphInput = {
  person: hadi,
  locale: "sv" as const,
  profileUrl: `${siteUrl}/om-hadi`,
  knowsAbout: ["Bokföring", "SEO"],
  personKnowsAbout: ["Bokföring"],
  offerings: [{ label: "Redovisning", url: `${siteUrl}/tjanster` }],
};

describe("Service JSON-LD", () => {
  it("only uses properties schema.org defines for Service", () => {
    const service = buildServiceJsonLd(
      services.bookkeeping,
      "sv",
      url,
      "Redovisning",
    );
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
    ...graphInput,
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
  const input = {
    article: withSources,
    author: hadi,
    locale: "sv" as const,
    url: `${siteUrl}/artiklar/${withSources.slug.sv}`,
    authorUrl: `${siteUrl}/om-hadi`,
    fallbackImage: `${siteUrl}/og.png`,
    index: { url: `${siteUrl}/artiklar`, name: "Artiklar" },
    relatedServices: [{ url, name: "Bokföring" }],
  };
  const node = buildArticleJsonLd(input);

  it("is about its related services and counts words, not link targets", () => {
    expect(node.about).toEqual([
      expect.objectContaining({ "@id": `${url}#service`, name: "Bokföring" }),
    ]);
    expect(node).not.toHaveProperty("wordCount");
    const body = [
      { type: "heading" as const, level: 2 as const, text: "Två ord" },
      {
        type: "paragraph" as const,
        text: "Läs om [löpande bokföring](service:bookkeeping) här.",
      },
      { type: "list" as const, items: ["ett", "två"] },
    ];
    expect(buildArticleJsonLd({ ...input, body }).wordCount).toBe(9);
  });

  it("mentions the glossary terms and services its text links to", () => {
    const links = { locale: "en" as const, articles: [] };
    const text = "[a](term:f-skatt) [b](service:payroll) [c](term:f-skatt)";
    expect(linkedTerms([{ type: "paragraph", text }], links)).toEqual([
      {
        name: "F-skatt",
        url: `${siteUrl}/en/accounting-glossary#f-skatt`,
      },
    ]);
    expect(linkedPageUrls(text, links)).toEqual([
      `${siteUrl}/en/services/${services.payroll.slug.en}`,
    ]);
  });

  it("cites the article's official sources only while pages show them", () => {
    expect(node.citation ?? []).toHaveLength(
      SHOW_SOURCES ? withSources.sources!.length : 0,
    );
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
    ...graphInput,
  })["@graph"] as Record<string, unknown>[];

  it("is one Organization whose offices each have a single address", () => {
    expect(organization["@type"]).toBe("Organization");
    // The registered office; it stays an Organization, not a second place.
    expect(organization.address).toMatchObject({
      addressLocality: "Mellerud",
      addressRegion: "Västra Götalands län",
    });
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
    expect(buildFaqJsonLd([global, service], "sv", "tjanster", url)).toBeNull();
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
      "@id": buildServiceJsonLd(services.bookkeeping, "sv", url, "Redovisning")[
        "@id"
      ],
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

describe("serializeJsonLd", () => {
  it("drops empty values and can't close the script tag", () => {
    const out = serializeJsonLd({
      name: "A & B </script>",
      sameAs: [],
      vatID: undefined,
      email: "",
      geo: { latitude: undefined },
      position: 0,
    });
    expect(out).not.toMatch(/[<>&]/);
    expect(JSON.parse(out)).toEqual({ name: "A & B </script>", position: 0 });
  });
});

describe("opening hours", () => {
  it("reads day ranges and single days", () => {
    expect(parseOpeningHours("Mo-Fr 09:00-17:00; Sa 10:00-14:00")).toEqual([
      expect.objectContaining({
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:00",
      }),
      expect.objectContaining({ dayOfWeek: ["Saturday"] }),
    ]);
  });

  it("gives nothing at all when a part can't be read", () => {
    for (const value of [
      undefined,
      "",
      "Mån–Fre 9–17",
      "Mo-Fr 09:00-17:00; Sa",
    ])
      expect(parseOpeningHours(value), value).toBeUndefined();
  });
});

describe("the person and profiles", () => {
  const graph = (socials: object) =>
    buildSiteGraphJsonLd({
      ...graphInput,
      business: { ...business, socials: { ...business.socials, ...socials } },
      locations,
      description: "…",
    })["@graph"] as Record<string, unknown>[];

  it("has a job title without the employer, in every language", () => {
    for (const locale of ["sv", "en", "ar"] as const) {
      const [, , person] = buildSiteGraphJsonLd({
        ...graphInput,
        locale,
        business,
        locations,
        description: "…",
      })["@graph"] as Record<string, unknown>[];
      expect(person.jobTitle).not.toContain("Economy Codes");
      expect(hadi.title[locale]).toContain(String(person.jobTitle));
    }
  });

  it("lists only filled-in web addresses in sameAs", () => {
    const [organization] = graph({
      linkedin: "https://www.linkedin.com/company/x",
      srfListing: "srfkonsulterna.se/x",
    });
    expect(organization.sameAs).toEqual([
      business.socials.facebook,
      "https://www.linkedin.com/company/x",
    ]);
  });
});

describe("a whole page's graph", () => {
  it.each(["sv", "en", "ar"] as const)("is consistent in %s", (locale) => {
    const pageUrl = `${siteUrl}/${locale}/service`;
    const service = services.bookkeeping;
    const blocks = [
      buildSiteGraphJsonLd({
        ...graphInput,
        locale,
        business,
        locations,
        description: "…",
      }),
      buildWebPageJsonLd({
        url: pageUrl,
        name: service.name[locale]!,
        locale,
        breadcrumb: true,
        mainEntity: `${pageUrl}#service`,
        about: buildSoftwareRef(`${siteUrl}/${locale}/software`),
      }),
      buildServiceJsonLd(service, locale, pageUrl, "Redovisning"),
      buildBreadcrumbJsonLd([{ name: "Hem", url: pageUrl }]),
      buildFaqJsonLd(
        [{ question: { sv: "Fråga?" }, answer: { sv: "Svar." } }],
        locale,
        "x",
        pageUrl,
      )!,
      buildItemListJsonLd(pageUrl, [{ name: "En", url: pageUrl }])!,
    ].map((block) => JSON.parse(serializeJsonLd(block)));
    expect(jsonLdProblems(blocks)).toEqual([]);
    expect(blocks[1].about["@id"]).toBe(SOFTWARE_ID);
    expect(blocks[2].name).toBe(service.name[locale]);
    expect(blocks[2].audience.audienceType).toHaveLength(
      service.whoItsFor[locale]!.length,
    );
  });

  it("reports broken references, duplicates and conflicts", () => {
    const id = `${siteUrl}/#a`;
    const problems = jsonLdProblems([
      { "@type": "Thing", "@id": id, name: "A" },
      { "@type": "Thing", "@id": id, name: "B", about: { "@id": `${id}b` } },
    ]);
    expect(problems).toHaveLength(3);
  });
});
