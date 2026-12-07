import { expect, test } from "@playwright/test";

/** /redovisningsbyra: every county and municipality, offices linked. */
const HUB = {
  sv: { path: "/redovisningsbyra", office: "/redovisningsbyra/trollhattan" },
  en: { path: "/en/accounting-firm", office: "/en/accounting-firm/mellerud" },
  ar: {
    path: encodeURI("/ar/مكتب-محاسبة"),
    office: encodeURI("/ar/مكتب-محاسبة/ترولهتان"),
  },
} as const;

for (const [locale, { path, office }] of Object.entries(HUB)) {
  test(`hub lists all 290 municipalities (${locale})`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();

    const directory = page.locator("#kommuner");
    await expect(directory.locator("h3")).toHaveCount(21);
    await expect(directory.locator("li")).toHaveCount(290);

    // Trollhättan and Mellerud link to their office pages.
    await expect(directory.locator("a")).toHaveCount(2);

    // The office page's breadcrumb goes back through the hub.
    await page.goto(office);
    const breadcrumb = page.getByRole("navigation", {
      name: /Brödsmulor|Breadcrumb|مسار التنقل/,
    });
    await expect(
      breadcrumb.locator(`a[href="${decodeURI(path)}"], a[href="${path}"]`),
    ).toHaveCount(1);
  });
}

// City pages start as "pending" (content/city-pages.ts): until one is set
// live it answers 404 and the directory doesn't link it.
test("pending city pages are not public", async ({ page, request }) => {
  for (const path of [
    "/redovisningsbyra/goteborg",
    "/en/accounting-firm/gothenburg",
    encodeURI("/ar/مكتب-محاسبة/يوتبوري"),
  ]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
  await page.goto("/redovisningsbyra");
  await expect(
    page.locator('#kommuner a[href="/redovisningsbyra/goteborg"]'),
  ).toHaveCount(0);
});

test("the glossary lists its terms with anchors", async ({ page }) => {
  const res = await page.goto("/ordlista");
  expect(res?.status()).toBe(200);
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("#f-skatt h3")).toHaveText("F-skatt");
  expect(await page.locator("h3").count()).toBeGreaterThanOrEqual(40);
});
