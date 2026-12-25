/**
 * One-off (2026-12-25): the software is now called Boknova, but the live
 * dashboard text of these pages and articles still says "our own program".
 * This swaps only those phrases and keeps every other dashboard edit, which
 * clearing the fields with `npm run cms:sync` would not.
 *
 *   npx tsx scripts/boknova-dashboard-text.ts            # preview
 *   npx tsx scripts/boknova-dashboard-text.ts --apply    # back up, then save
 *
 * Run it after the deploy that adds `boknova:` links (lib/content/links.ts);
 * older code can't resolve them. Undo pages with
 * `npm run cms:sync -- --restore <backup dir>/pages`. Can be deleted once run.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { loadEnvConfig } from "@next/env";

import type { BoknovaPageKey } from "@/content/boknova";
import { homeSoftware } from "@/content/home";
import { softwareOverview } from "@/content/software-pages";
import type { Locale, Localized } from "@/content/types";

import { callTool, mcpEndpoint, mcpToken } from "./mcp-client";

loadEnvConfig(process.cwd());

const LOCALES: Locale[] = ["sv", "en", "ar"];

/** Pages whose body text names the software; the value is what it links to. */
const PAGES: Record<string, BoknovaPageKey | "internal"> = {
  "service:advisory": "software",
  "service:annual-closing": "bokslut",
  "service:arabic-speaking-accounting": "arabic",
  "service:association-formation": "software",
  "service:bookkeeping": "bokforing",
  "service:bookkeeping-correction": "bokforing",
  "service:business-registration": "software",
  "service:car-dealership-accounting": "carDealers",
  "service:payroll": "lon",
  "service:tax-reporting": "software",
  "service:vat-reporting": "moms",
  // These keep their link to our own /bokforingsprogram page.
  "service:fortnox-support": "internal",
  "location:mellerud": "internal",
  redovisningsbyra: "internal",
};

const ARTICLES: Record<string, BoknovaPageKey | "name"> = {
  "bookkeeping-records-sweden": "kvitton",
  "vat-rates-sweden": "name",
};

const PAGE_LINK = String.raw`\]\(page:/bokforingsprogram\)`;
const OLD: Record<Locale, string> = {
  sv: "vårt eget (?:bokförings)?program",
  en: String.raw`\bour own (?:accounting )?(?:program|software)`,
  ar: "برنامج المحاسبة الخاص بنا|برنامجنا الخاص(?: للمحاسبة)?|(?<=Fortnox أو )برنامجنا",
};
const OLD_LINKED: Record<Locale, string> = {
  sv: `vårt (?:eget \\[|\\[eget )(?:bokförings)?program${PAGE_LINK}|\\[vårt eget (?:bokförings)?program${PAGE_LINK}`,
  en: `\\bour (?:own \\[|\\[own )(?:accounting )?(?:software|program)${PAGE_LINK}|\\[our own (?:accounting )?(?:software|program)${PAGE_LINK}`,
  ar: `\\[(?:${OLD.ar})${PAGE_LINK}`,
};
const INTERNAL: Record<Locale, string> = {
  sv: "[bokföringsprogrammet Boknova](page:/bokforingsprogram)",
  en: "the [Boknova accounting software](page:/bokforingsprogram)",
  ar: "[برنامج المحاسبة Boknova](page:/bokforingsprogram)",
};
/** The payroll module's link text, on the payroll page. */
const PAYROLL_MODULE: [string, string][] = [
  ["[lönemodulen i vårt bokföringsprogram](", "[lönemodulen i Boknova]("],
  [
    "[payroll module in our accounting software](",
    "[payroll module in Boknova](",
  ],
  ["[وحدة الرواتب في برنامجنا المحاسبي](", "[وحدة الرواتب في Boknova]("],
];

function external(key: BoknovaPageKey, locale: Locale): string {
  const link = `[Boknova](boknova:${key})`;
  return {
    sv: `vårt systerbolags program ${link}`,
    en: `our sister company's software ${link}`,
    ar: `برنامج ${link} من شركتنا الشقيقة`,
  }[locale];
}

export function renameSoftware(
  text: string,
  locale: Locale,
  target: BoknovaPageKey | "internal" | "name",
): string {
  const name = locale === "ar" ? "برنامج Boknova" : "Boknova";
  const outside =
    target === "internal" || target === "name"
      ? null
      : external(target, locale);
  let out = text.replace(
    new RegExp(OLD_LINKED[locale], "g"),
    outside ?? INTERNAL[locale],
  );
  out = out.replace(new RegExp(OLD[locale], "g"), outside ?? name);
  for (const [from, to] of PAYROLL_MODULE) out = out.replace(from, to);
  return out;
}

type Block = { text?: string } & Record<string, unknown>;
type Body = Partial<Record<Locale, Block[]>>;

/** The languages whose body changes, with the new body. */
export function renameBody(
  body: Body,
  target: BoknovaPageKey | "internal" | "name",
  log: (line: string) => void = () => {},
): Body {
  const patch: Body = {};
  for (const locale of LOCALES) {
    const blocks = body[locale];
    if (!blocks) continue;
    const next = blocks.map((block) => {
      if (typeof block.text !== "string") return block;
      const text = renameSoftware(block.text, locale, target);
      if (text === block.text) return block;
      const at = text.indexOf("Boknova");
      log(`  ${locale}: …${text.slice(Math.max(0, at - 70), at + 60)}…`);
      return { ...block, text };
    });
    if (next.some((block, i) => block !== blocks[i])) patch[locale] = next;
  }
  return patch;
}

const { hero } = softwareOverview;

/** Short fields, set only while the dashboard still has exactly `from` in Swedish. */
const FIELDS: {
  page: string;
  group: "seo" | "text";
  key: string;
  from: string;
  to: Localized<string>;
}[] = [
  {
    page: "home",
    group: "text",
    key: "softwareLead",
    from: "Vårt eget bokföringsprogram för företag i Sverige. Skicka fakturor och följ betalningarna, bokför med kvitton som underlag, redovisa moms, flytta bokföring med SIE och skapa lönebesked.",
    to: homeSoftware.lead,
  },
  {
    page: "bokforingsprogram",
    group: "text",
    key: "heroTitle",
    from: "Bokföringsprogram för svenska företag",
    to: hero.title,
  },
  {
    page: "bokforingsprogram",
    group: "seo",
    key: "title",
    from: "Bokföringsprogram för svenska företag | Economy Codes",
    to: {
      sv: "Boknova – bokföringsprogram för svenska företag",
      en: "Boknova – accounting software for Swedish businesses",
      ar: "Boknova – برنامج محاسبة للشركات في السويد",
    },
  },
];

type Override = {
  blocks?: { body?: Body };
  seo?: Record<string, Localized<string>>;
  text?: Record<string, Localized<string>>;
};

async function main() {
  if (!mcpToken()) throw new Error("MCP_API_TOKEN is not set (.env.local)");
  const apply = process.argv.includes("--apply");
  console.log(`Endpoint: ${mcpEndpoint()}`);
  const backup = path.join(
    ".override-backups",
    `boknova-${new Date().toISOString().replace(/[:.]/g, "-")}`,
  );
  const save = async (
    kind: "pages" | "articles",
    id: string,
    before: unknown,
    patch: object,
  ) => {
    if (!apply) return;
    await mkdir(path.join(backup, kind), { recursive: true });
    await writeFile(
      path.join(backup, kind, `${encodeURIComponent(id)}.json`),
      `${JSON.stringify(before, null, 2)}\n`,
    );
    await (kind === "pages"
      ? callTool("update_page", { key: id, patch })
      : callTool("update_article", { id, patch }));
    console.log("  saved");
  };

  const pages = new Set([...Object.keys(PAGES), ...FIELDS.map((f) => f.page)]);
  for (const key of pages) {
    const { override } = await callTool<{ override: Override | null }>(
      "get_page",
      { key },
    );
    console.log(`\n${key}`);
    const patch: Record<string, Record<string, unknown>> = {};
    if (override?.blocks?.body && PAGES[key]) {
      const body = renameBody(override.blocks.body, PAGES[key], console.log);
      if (Object.keys(body).length > 0) patch.blocks = { body };
    }
    for (const field of FIELDS.filter((f) => f.page === key)) {
      if (override?.[field.group]?.[field.key]?.sv !== field.from) continue;
      (patch[field.group] ??= {})[field.key] = field.to;
      console.log(`  ${field.group}.${field.key}: ${field.to.sv}`);
    }
    if (Object.keys(patch).length === 0) console.log("  nothing to change");
    else await save("pages", key, override, patch);
  }

  for (const [id, target] of Object.entries(ARTICLES)) {
    const result = await callTool<{ article: { body: Body } }>("get_article", {
      id,
    });
    console.log(`\narticle ${id}`);
    const body = renameBody(result.article.body, target, console.log);
    if (Object.keys(body).length === 0) console.log("  nothing to change");
    else await save("articles", id, result, { body });
  }
  console.log(
    apply
      ? `\nDone. Backup: ${backup}`
      : "\nPreview: nothing changed. Run with --apply to save.",
  );
}

if (process.argv[1]?.endsWith("boknova-dashboard-text.ts")) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
