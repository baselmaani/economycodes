import { gzipSync } from "node:zlib";

import { test, expect } from "@playwright/test";

/**
 * HTML weight per page, raw and gzipped. The raw size is what the phone
 * parses and hydrates; most of it is the header, footer and RSC payload
 * every page shares, so a regression there shows up on all of them.
 * Budgets sit a little above the current size: lower them as pages shrink.
 */
const BUDGETS: [path: string, rawKb: number, gzipKb: number][] = [
  ["/", 455, 60],
  ["/ar", 495, 66],
  // ~1 300 words of body, table and FAQs since the 2026-12-07 rewrite
  // (was ~300): the text is in the HTML, the RSC payload and the FAQ JSON-LD.
  // gzip 45 -> 48 after the 2026-12-25 redesign (dark hero, contents list),
  // which added about 2 KB.
  ["/tjanster/bokforing", 290, 48],
  ["/kontakt", 170, 28],
];

for (const [path, rawKb, gzipKb] of BUDGETS) {
  test(`${path} stays within ${rawKb} KB of HTML`, async ({ request }) => {
    const html = await (await request.get(encodeURI(path))).text();
    const raw = Buffer.byteLength(html);
    expect(raw / 1024, "raw KB").toBeLessThan(rawKb);
    expect(gzipSync(html).length / 1024, "gzip KB").toBeLessThan(gzipKb);
    // Icons are plain server-rendered SVG (components/icons), not
    // lucide-react client components carrying their paths as props.
    expect(html).not.toContain("iconNode");
  });
}
