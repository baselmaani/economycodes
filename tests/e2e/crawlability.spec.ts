import { test, expect, type APIRequestContext } from "@playwright/test";

/**
 * What a crawler that doesn't run JavaScript sees: the raw HTML of a page
 * must link every hub, service, office and the articles index of its
 * language, and the other languages' homepages. These links used to exist
 * only once a menu was opened in the browser.
 */

const PREFIX = { sv: "", en: "/en", ar: "/ar" } as const;
type Locale = keyof typeof PREFIX;

const CONTACT = {
  sv: "/kontakt",
  en: "/en/contact",
  ar: "/ar/اتصل-بنا",
} as const;

const ORIGIN = "https://www.economycodes.com";

async function sitemapPaths(request: APIRequestContext): Promise<string[]> {
  const xml = await (await request.get("/sitemap.xml")).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
    const path = decodeURI(new URL(m[1]).pathname);
    return path === "/" ? "/" : path.replace(/\/$/, "");
  });
}

function hrefsIn(html: string): Set<string> {
  return new Set(
    [...html.matchAll(/<a\b[^>]*\bhref="([^"#?]+)/g)].map((m) => {
      const href = m[1].replace(/&amp;/g, "&");
      const path = href.startsWith("http")
        ? new URL(href).origin === ORIGIN
          ? new URL(href).pathname
          : href
        : href;
      return decodeURI(path);
    }),
  );
}

function localeOf(path: string): Locale {
  if (path === "/en" || path.startsWith("/en/")) return "en";
  if (path === "/ar" || path.startsWith("/ar/")) return "ar";
  return "sv";
}

/** Two-segment pages under these hubs (services, offices) and the hubs themselves. */
function isNavTarget(path: string): boolean {
  const segments = path.split("/").filter(Boolean);
  const local = localeOf(path) === "sv" ? segments : segments.slice(1);
  if (local.length === 0) return false;
  // Articles are linked from the index, not from every page.
  const articleHubs = ["artiklar", "insights", "مقالات"];
  if (articleHubs.includes(local[0])) return local.length === 1;
  // Legal pages are in the footer; everything else at depth 1–2 is navigation.
  return local.length <= 2;
}

for (const locale of ["sv", "en", "ar"] as const) {
  test(`raw HTML of the ${locale} homepage links its navigation pages`, async ({
    request,
  }) => {
    const home = PREFIX[locale] || "/";
    const html = await (await request.get(home)).text();
    const links = hrefsIn(html);
    const expected = (await sitemapPaths(request)).filter(
      (path) => localeOf(path) === locale && isNavTarget(path),
    );
    expect(expected.length).toBeGreaterThan(20);
    const missing = expected.filter((path) => !links.has(path));
    expect(missing, `not linked from ${home}`).toEqual([]);
  });

  test(`raw HTML of a ${locale} page links the other languages`, async ({
    request,
  }) => {
    const html = await (await request.get(encodeURI(CONTACT[locale]))).text();
    for (const other of ["sv", "en", "ar"] as const) {
      if (other === locale) continue;
      expect(html, `hreflang="${other}" link`).toMatch(
        new RegExp(
          `<a\\b[^>]*hrefLang="${other}"|<a\\b[^>]*hreflang="${other}"`,
        ),
      );
    }
  });
}

test.describe("social preview images", () => {
  // Regression: "/en/tjanster/opengraph-image" was read as a service slug
  // and redirected, so shared links had no preview on the en/ar hubs.
  for (const path of [
    "/en/services",
    "/ar/الخدمات",
    "/en/digital-marketing-agency-sweden",
    "/ar/تطوير-البرمجيات",
  ]) {
    test(`og:image of ${path} is served directly`, async ({ request }) => {
      const html = await (await request.get(encodeURI(path))).text();
      const image = html.match(
        /<meta property="og:image" content="([^"]+)"/,
      )?.[1];
      expect(image, "og:image").toBeTruthy();
      const res = await request.get(new URL(image!).pathname, {
        maxRedirects: 0,
      });
      expect(res.status(), image).toBe(200);
      expect(res.headers()["content-type"]).toContain("image/png");
    });
  }
});

test("llms files are fetchable but not indexable", async ({ request }) => {
  for (const path of ["/llms.txt", "/llms-full.txt"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    expect(res.headers()["x-robots-tag"], path).toBe("noindex");
  }
});

test.describe("structured data", () => {
  function jsonLd(html: string): Record<string, unknown>[] {
    return [
      ...html.matchAll(
        /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
      ),
    ].flatMap((m) => {
      const data = JSON.parse(m[1]);
      return data["@graph"] ?? [data];
    });
  }

  // Google: FAQ content repeated across a site is marked up once.
  test("no FAQ question is marked up on two pages", async ({ request }) => {
    const pages = [
      "/",
      "/tjanster",
      "/om-hadi",
      "/tjanster/bokforing",
      "/digital-marknadsforing",
      "/systemutveckling",
      "/artiklar/redovisning-i-sverige-guide",
    ];
    const seen = new Map<string, string>();
    for (const path of pages) {
      const html = await (await request.get(path)).text();
      for (const node of jsonLd(html)) {
        if (node["@type"] !== "FAQPage") continue;
        for (const q of node.mainEntity as { name: string }[]) {
          expect(seen.get(q.name), `${q.name} on ${path}`).toBeUndefined();
          seen.set(q.name, path);
        }
      }
    }
    expect(seen.size).toBeGreaterThan(5);
  });

  test("a service page names itself, its service and its breadcrumb", async ({
    request,
  }) => {
    const nodes = jsonLd(
      await (await request.get("/tjanster/bokforing")).text(),
    );
    const ids = new Set(nodes.map((node) => node["@id"]));
    const page = nodes.find((node) => node["@type"] === "WebPage")!;
    expect(page).toBeTruthy();
    for (const key of ["breadcrumb", "mainEntity", "isPartOf"] as const) {
      const ref = (page[key] as { "@id": string })["@id"];
      expect(ids.has(ref), `${key} → ${ref}`).toBe(true);
    }
  });
});
