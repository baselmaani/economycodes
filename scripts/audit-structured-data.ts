/**
 * Crawls every sitemap URL and checks its JSON-LD, canonical and links.
 *
 *   npx tsx scripts/audit-structured-data.ts                        (live site)
 *   npx tsx scripts/audit-structured-data.ts http://localhost:3000  (local build)
 *
 * The site's absolute URLs use its production domain, so against another
 * base they are fetched from that base instead. Exits 1 on any problem.
 */
import {
  extractJsonLd,
  jsonLdProblems,
  pageNode,
  topLevelNodes,
} from "../tests/helpers/json-ld";

const base = (process.argv[2] ?? "https://www.economycodes.com").replace(
  /\/$/,
  "",
);
const CONCURRENCY = 6;
const headers = { "user-agent": "structured-data-audit" };

async function each<T>(items: T[], run: (item: T) => Promise<void>) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      for (let item = queue.shift(); item; item = queue.shift())
        await run(item);
    }),
  );
}

async function main() {
  const sitemap = await fetch(`${base}/sitemap.xml`, { headers });
  if (!sitemap.ok) throw new Error(`${base}/sitemap.xml: ${sitemap.status}`);
  const urls = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  if (urls.length === 0) throw new Error("The sitemap is empty");

  const siteOrigin = new URL(urls[0]).origin;
  const local = (url: string) => url.replace(siteOrigin, base);
  const problems: string[] = [];
  const signatures = new Map<string, string[]>();
  const links = new Map<string, string>();

  await each(urls, async (url) => {
    const name = decodeURI(url);
    const response = await fetch(local(url), { headers, redirect: "manual" });
    if (response.status !== 200) {
      problems.push(`${name}: HTTP ${response.status}`);
      return;
    }
    const html = await response.text();
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    const lang = html.match(/<html[^>]* lang="([^"]+)"/)?.[1];

    let blocks: ReturnType<typeof extractJsonLd>;
    try {
      blocks = extractJsonLd(html);
    } catch (error) {
      problems.push(`${name}: invalid JSON-LD (${String(error)})`);
      return;
    }
    for (const problem of jsonLdProblems(blocks))
      problems.push(`${name}: ${problem}`);

    const page = pageNode(blocks);
    // new URL(): the home page's canonical has no trailing slash.
    if (!page) problems.push(`${name}: no WebPage node`);
    else if (
      !canonical ||
      new URL(String(page.url)).href !== new URL(canonical).href
    )
      problems.push(`${name}: WebPage ${page.url} ≠ canonical ${canonical}`);
    if (page && page.inLanguage !== lang)
      problems.push(`${name}: inLanguage ${page.inLanguage} ≠ lang ${lang}`);

    const signature = topLevelNodes(blocks)
      .map((node) => String(node["@type"]))
      .sort()
      .join(", ");
    signatures.set(signature, [...(signatures.get(signature) ?? []), name]);

    const hrefs = [
      ...html.matchAll(/<(?:a|link)\b[^>]*?\bhref="([^"]+)"/g),
      ...JSON.stringify(blocks).matchAll(/"(?:url|item)":"([^"]+)"/g),
    ].map((match) => match[1].replace(/&amp;/g, "&"));
    for (const href of hrefs) {
      if (!URL.canParse(href, url)) continue;
      const target = new URL(href, url);
      target.hash = "";
      target.search = "";
      if (target.origin !== siteOrigin) continue;
      if (/^\/(_next|api|admin)(\/|$)/.test(target.pathname)) continue;
      if (!links.has(target.href)) links.set(target.href, name);
    }
  });

  await each([...links], async ([url, from]) => {
    const { status } = await fetch(local(url), { headers, redirect: "manual" });
    if (status !== 200)
      problems.push(`${from}: links to ${decodeURI(url)} (HTTP ${status})`);
  });

  console.log(`${urls.length} pages, ${links.size} internal URLs\n`);
  for (const [signature, pages] of signatures)
    console.log(`[${pages.length}] ${signature}\n    ${pages[0]}`);
  console.log(`\n${problems.length} problem(s)`);
  for (const problem of problems) console.log(`- ${problem}`);
  if (problems.length > 0) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
