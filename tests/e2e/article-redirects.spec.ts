import { test, expect } from "@playwright/test";

/**
 * Articles merged into a service page (config/article-redirects.ts) answer
 * with one permanent redirect, Arabic paths included.
 */
const CASES = [
  [
    "/artiklar/boka-redovisningskonsult-pa-arabiska",
    "/tjanster/arabisk-redovisningskonsult-i-sverige",
  ],
  [
    "/artiklar/hjalp-registrera-foretag-sverige",
    "/tjanster/foretagsregistrering",
  ],
  ["/en/insights/help-register-business-sweden", "/en/services/"],
  ["/ar/مقالات/حجز-استشارة-محاسبية-بالعربية-في-السويد", "/ar/الخدمات/"],
] as const;

for (const [from, to] of CASES) {
  test(`${from} redirects permanently`, async ({ request }) => {
    const res = await request.get(encodeURI(from), { maxRedirects: 0 });
    expect(res.status()).toBe(308);
    const location = decodeURI(
      new URL(res.headers().location, "http://x").pathname,
    );
    expect(location.startsWith(to), location).toBe(true);
    const landed = await request.get(encodeURI(location));
    expect(landed.status()).toBe(200);
  });
}
