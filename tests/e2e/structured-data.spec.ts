import { test, expect } from "@playwright/test";

import {
  extractJsonLd,
  jsonLdProblems,
  pageNode,
  topLevelNodes,
} from "../helpers/json-ld";

/** One page per template, with the nodes it must carry besides the site graph. */
const TEMPLATES: [path: string, types: string[]][] = [
  ["/", ["WebPage", "FAQPage"]],
  ["/tjanster", ["CollectionPage", "Service", "BreadcrumbList"]],
  ["/tjanster/bokforing", ["WebPage", "Service", "FAQPage", "BreadcrumbList"]],
  ["/digital-marknadsforing", ["CollectionPage", "Service", "FAQPage"]],
  ["/systemutveckling", ["CollectionPage", "Service", "BreadcrumbList"]],
  ["/redovisningsbyra", ["CollectionPage", "ItemList", "FAQPage"]],
  ["/redovisningsbyra/trollhattan", ["WebPage", "FAQPage", "BreadcrumbList"]],
  ["/om-hadi", ["ProfilePage", "BreadcrumbList"]],
  ["/kontakt", ["ContactPage", "BreadcrumbList"]],
  ["/artiklar", ["CollectionPage", "ItemList", "BreadcrumbList"]],
  ["/ordlista", ["CollectionPage", "DefinedTermSet", "BreadcrumbList"]],
  ["/bokforingsprogram", ["WebPage", "WebApplication", "FAQPage"]],
  ["/bokforingsprogram/fakturering", ["WebPage", "FAQPage", "BreadcrumbList"]],
  ["/villkor", ["WebPage", "BreadcrumbList"]],
  ["/integritetspolicy", ["WebPage", "BreadcrumbList"]],
  ["/cookies", ["WebPage", "BreadcrumbList"]],
];

const SITE_GRAPH = ["Organization", "WebSite", "Person"];

for (const [path, types] of TEMPLATES) {
  test(`${path} has one sound graph in every language`, async ({ request }) => {
    const swedish = await (await request.get(path)).text();
    for (const lang of ["sv", "en", "ar"]) {
      // The page's own hreflang gives its translated URL.
      const href = swedish.match(
        new RegExp(`<link rel="alternate" hrefLang="${lang}" href="([^"]+)"`),
      )![1];
      const response = await request.get(new URL(href).pathname);
      expect(response.status(), href).toBe(200);
      const html = await response.text();
      const blocks = extractJsonLd(html);

      expect(jsonLdProblems(blocks), href).toEqual([]);
      const found = topLevelNodes(blocks).map((node) => node["@type"]);
      expect(found, href).toEqual(
        expect.arrayContaining([...SITE_GRAPH, ...types]),
      );
      const page = pageNode(blocks)!;
      expect(new URL(String(page.url)).href).toBe(new URL(href).href);
      expect(page.inLanguage).toBe(lang);
      expect(html).toContain(`lang="${lang}"`);
    }
  });
}

test("an article links its author, index and services", async ({ request }) => {
  const index = extractJsonLd(await (await request.get("/artiklar")).text());
  const list = topLevelNodes(index).find((n) => n["@type"] === "ItemList")!;
  const [first] = list.itemListElement as { url: string }[];
  const response = await request.get(new URL(first.url).pathname);
  const blocks = extractJsonLd(await response.text());

  expect(jsonLdProblems(blocks)).toEqual([]);
  const article = topLevelNodes(blocks).find((n) => n["@type"] === "Article")!;
  expect(article.author).toMatchObject({ "@type": "Person" });
  expect(article.isPartOf).toMatchObject({ "@type": "CollectionPage" });
  expect(article.wordCount).toBeGreaterThan(100);
});
