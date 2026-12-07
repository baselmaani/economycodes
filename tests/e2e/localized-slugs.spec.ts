import { expect, test, type APIResponse, type Page } from "@playwright/test";

/**
 * Articles, services and offices have a different slug in each language.
 * - A URL carrying another language's slug permanently redirects to the
 *   page's own URL in the requested language (instead of 404ing).
 * - The language switcher opens the translated page, not the current slug
 *   under the other language's prefix.
 *
 * Expected URLs come from each page's hreflang alternates, so the article
 * case works whether the build reads the CMS database or the static
 * content/articles fallback.
 */

const LOCALES = ["sv", "en", "ar"] as const;
type Locale = (typeof LOCALES)[number];
type Alternates = Record<Locale, string>;

const LANGUAGE_NAMES: Record<Locale, string> = {
  sv: "Svenska",
  en: "English",
  ar: "العربية",
};

/** Static pages with per-language slugs (content/services.ts, content/location-pages.ts). */
const STATIC_PAGES = [
  { kind: "service", path: "/tjanster/bokforing" },
  {
    kind: "marketing service",
    path: "/digital-marknadsforing/sokmotoroptimering-seo",
  },
  { kind: "office", path: "/redovisningsbyra/trollhattan" },
];

/** Percent-encoded path of each locale's hreflang alternate on the current page. */
async function readAlternates(page: Page): Promise<Alternates> {
  const links = await page
    .locator('link[rel="alternate"][hreflang]')
    .evaluateAll((els) =>
      els.map((el) => [
        el.getAttribute("hreflang"),
        new URL((el as HTMLLinkElement).href).pathname,
      ]),
    );
  const map = Object.fromEntries(links) as Partial<Alternates>;
  for (const locale of LOCALES) {
    expect(map[locale], `hreflang ${locale} on ${page.url()}`).toBeTruthy();
  }
  return map as Alternates;
}

/**
 * Every Location header on a response, decoded. `next start` sends the
 * Location header twice (identical values) on the first, uncached render of
 * a page-level permanentRedirect; Vercel sends it once. Checking each value
 * keeps the test strict about the target on either host.
 */
function locations(res: APIResponse): string[] {
  return res
    .headersArray()
    .filter(({ name }) => name.toLowerCase() === "location")
    .map(({ value }) => decodeURI(value));
}

const lastSegment = (path: string) => path.slice(path.lastIndexOf("/") + 1);

/** `path` with its slug swapped for another one (both percent-encoded). */
const withSlug = (path: string, slug: string) =>
  path.slice(0, path.lastIndexOf("/") + 1) + slug;

/** First published article whose sv and en slugs differ, as its sv path. */
async function findTranslatedArticle(page: Page): Promise<string | undefined> {
  await page.goto("/artiklar");
  const hrefs = await page
    .locator('main a[href^="/artiklar/"]')
    .evaluateAll((els) => [
      ...new Set(els.map((el) => el.getAttribute("href")!)),
    ]);
  for (const href of hrefs.slice(0, 10)) {
    await page.goto(href);
    const alternates = await readAlternates(page);
    if (lastSegment(alternates.sv) !== lastSegment(alternates.en)) return href;
  }
  return undefined;
}

/** Pages to check: one article from the listing plus the static pages. */
async function pagesToCheck(page: Page) {
  const article = await findTranslatedArticle(page);
  expect(article, "an article with distinct sv/en slugs").toBeTruthy();
  return [{ kind: "article", path: article! }, ...STATIC_PAGES];
}

test.describe("slug from another language", () => {
  test("permanently redirects to the page in the requested language", async ({
    page,
    request,
  }) => {
    for (const { kind, path } of await pagesToCheck(page)) {
      await page.goto(path);
      const alternates = await readAlternates(page);

      for (const target of LOCALES) {
        const ownSlug = lastSegment(alternates[target]);
        for (const source of LOCALES) {
          const foreignSlug = lastSegment(alternates[source]);
          // Same slug in both languages (e.g. "trollhattan" in sv and en).
          if (foreignSlug === ownSlug) continue;

          const from = withSlug(alternates[target], foreignSlug);
          const label = `${kind}: ${source} slug under ${target} (${decodeURI(from)})`;
          const res = await request.get(from, { maxRedirects: 0 });
          expect(res.status(), label).toBe(308);
          const targets = locations(res);
          expect(targets.length, label).toBeGreaterThan(0);
          for (const location of targets) {
            expect(location, label).toBe(decodeURI(alternates[target]));
          }
        }

        // The page's own URL in each language is served as-is.
        const own = await request.get(alternates[target], { maxRedirects: 0 });
        expect(own.status(), `${kind}: ${decodeURI(alternates[target])}`).toBe(
          200,
        );
      }
    }
  });

  test("a foreign slug under the wrong offering redirects in one hop", async ({
    request,
  }) => {
    const res = await request.get("/en/services/sokmotoroptimering-seo", {
      maxRedirects: 0,
    });
    expect(res.status()).toBe(308);
    const targets = locations(res);
    expect(targets.length).toBeGreaterThan(0);
    for (const location of targets) {
      expect(location).toBe("/en/digital-marketing-agency-sweden/seo");
    }
  });

  test("unknown slugs are still 404", async ({ request }) => {
    for (const path of [
      "/en/insights/finns-inte",
      "/en/services/finns-inte",
      "/redovisningsbyra/finns-inte",
      encodeURI("/ar/مكتب-محاسبة/finns-inte"),
    ]) {
      expect((await request.get(path)).status(), path).toBe(404);
    }
  });
});

test.describe("hreflang", () => {
  // Regression: next-intl's `Link` response header listed the current slug
  // under every language (e.g. /en/insights/<Swedish slug>), contradicting
  // the page's own <link rel="alternate"> tags and sending crawlers to URLs
  // that only exist as redirects.
  test("comes only from the page's link tags, never a Link header", async ({
    page,
    request,
  }) => {
    for (const { kind, path } of await pagesToCheck(page)) {
      await page.goto(path);
      const alternates = await readAlternates(page);
      for (const locale of LOCALES) {
        const res = await request.get(alternates[locale]);
        expect(res.status(), `${kind} ${locale}`).toBe(200);
        expect(res.headers()["link"] ?? "", `${kind} ${locale}`).not.toContain(
          "hreflang",
        );
      }
    }
  });

  test("is reciprocal and self-canonical in every language", async ({
    page,
  }) => {
    for (const { kind, path } of await pagesToCheck(page)) {
      await page.goto(path);
      const alternates = await readAlternates(page);
      for (const locale of LOCALES) {
        await page.goto(alternates[locale]);
        expect(await readAlternates(page), `${kind} ${locale}`).toEqual(
          alternates,
        );
        const canonical = await page
          .locator('link[rel="canonical"]')
          .getAttribute("href");
        expect(new URL(canonical!).pathname, `${kind} ${locale}`).toBe(
          alternates[locale],
        );
      }
    }
  });
});

test.describe("unknown URLs", () => {
  // Regression: these fell through to the Swedish-only global 404.
  for (const [path, locale, dir] of [
    ["/finns-inte", "sv", "ltr"],
    ["/en/does-not-exist", "en", "ltr"],
    ["/ar/does-not-exist/deeper", "ar", "rtl"],
  ] as const) {
    test(`${path} is a 404 in ${locale}`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(404);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("html")).toHaveAttribute("dir", dir);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        "content",
        /noindex/,
      );
      // The site header is there, so the visitor can navigate on.
      await expect(page.getByRole("banner")).toBeVisible();
    });
  }
});

test.describe("Arabic legacy redirect", () => {
  // Regression: the unencoded Arabic source never matched a request.
  test("old association URL redirects to the current one", async ({
    request,
  }) => {
    const res = await request.get(encodeURI("/ar/الخدمات/تأسيس-جمعية"), {
      maxRedirects: 0,
    });
    expect(res.status()).toBe(308);
    for (const location of locations(res)) {
      expect(location).toBe("/ar/الخدمات/تأسيس-جمعية-في-السويد");
    }
  });

  for (const [from, to] of [
    ["تروللهاتان", "ترولهتان"],
    ["ميلروود", "ميلرود"],
  ]) {
    test(`office ${from} redirects to its new spelling`, async ({
      request,
    }) => {
      const res = await request.get(encodeURI(`/ar/مكتب-محاسبة/${from}`), {
        maxRedirects: 0,
      });
      expect(res.status()).toBe(308);
      for (const location of locations(res)) {
        expect(location).toBe(`/ar/مكتب-محاسبة/${to}`);
      }
      const page = await request.get(encodeURI(`/ar/مكتب-محاسبة/${to}`));
      expect(page.status()).toBe(200);
    });
  }
});

test.describe("language switcher", () => {
  test.use({ viewport: { width: 1400, height: 900 } });

  async function switchTo(page: Page, locale: Locale) {
    const header = page.locator("header");
    await header
      .getByRole("button", { name: /Byt språk|Change language|تغيير اللغة/ })
      .click();
    await header
      .getByRole("link", { name: LANGUAGE_NAMES[locale], exact: true })
      .click();
  }

  test("opens the translated page for articles, services and offices", async ({
    page,
  }) => {
    for (const { kind, path } of await pagesToCheck(page)) {
      await page.goto(path);
      const alternates = await readAlternates(page);

      for (const locale of ["en", "ar", "sv"] as const) {
        await switchTo(page, locale);
        await expect(page, `${kind} -> ${locale}`).toHaveURL(
          (url) => url.pathname === alternates[locale],
        );
        await expect(page.locator("html")).toHaveAttribute("lang", locale);
        await expect(page.locator("h1")).toBeVisible();
        await expect(page.locator("h1")).not.toHaveText(/404|not found/i);
      }
    }
  });

  test("still switches pages without per-language slugs", async ({ page }) => {
    await page.goto("/");
    for (const [locale, path] of [
      ["en", "/en"],
      ["ar", "/ar"],
      ["sv", "/"],
    ] as const) {
      await switchTo(page, locale);
      await expect(page).toHaveURL((url) => url.pathname === path);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
    }
  });
});
