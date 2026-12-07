import { gzipSync } from "node:zlib";

import { test, expect } from "@playwright/test";

/**
 * HTML weight per page, raw and gzipped. The raw size is what the phone
 * parses and hydrates; most of it is the header, footer and RSC payload
 * every page shares, so a regression there shows up on all of them.
 * Budgets sit a little above the current size: lower them as pages shrink.
 */
const BUDGETS: [path: string, rawKb: number, gzipKb: number][] = [
  ["/", 600, 72],
  ["/ar", 645, 78],
  ["/tjanster/bokforing", 325, 45],
  ["/kontakt", 265, 37],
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
