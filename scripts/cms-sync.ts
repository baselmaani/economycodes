/**
 * Clears dashboard edits that would hide rewritten code copy
 * (content/override-resets.ts), through the site's own MCP endpoint, so each
 * change goes through the same validation and cache invalidation as an edit
 * in the dashboard.
 *
 *   npm run cms:sync                         # dry run: what would be cleared
 *   npm run cms:sync -- --apply              # back up every touched page, then clear
 *   npm run cms:sync -- --restore <dir>      # put a backup back (replace_page)
 *
 * Needs MCP_API_TOKEN (and optionally CMS_SYNC_URL, default the live site's
 * /api/mcp) in .env.local. Backups go to .override-backups/<time>/<page>.json
 * (git-ignored); --apply never runs without writing them first.
 */
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { loadEnvConfig } from "@next/env";

import { OVERRIDE_RESETS } from "@/content/override-resets";
import { getPageDef } from "@/lib/cms/pages";
import {
  buildResetPatch,
  overriddenFields,
  resetFieldProblems,
} from "@/lib/cms/override-reset";
import type { PageOverrideData } from "@/lib/cms/schemas";

loadEnvConfig(process.cwd());

const endpoint =
  process.env.CMS_SYNC_URL ??
  `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.economycodes.com"}/api/mcp`;
const token = process.env.MCP_API_TOKEN;

let requestId = 0;

/** One MCP tools/call over Streamable HTTP; returns the tool's JSON result. */
async function callTool<T>(name: string, args: object): Promise<T> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: ++requestId,
      method: "tools/call",
      params: { name, arguments: args },
    }),
  });
  if (!response.ok) {
    throw new Error(
      `${name}: HTTP ${response.status} ${await response.text()}`,
    );
  }
  const message = (await response.json()) as {
    result?: { isError?: boolean; content: { type: string; text: string }[] };
    error?: { message: string };
  };
  if (message.error) throw new Error(`${name}: ${message.error.message}`);
  const text = message.result?.content.find((c) => c.type === "text")?.text;
  if (message.result?.isError || text === undefined) {
    throw new Error(`${name}: ${text ?? "no result"}`);
  }
  return JSON.parse(text) as T;
}

async function getOverride(key: string): Promise<PageOverrideData | null> {
  const page = await callTool<{ override: PageOverrideData | null }>(
    "get_page",
    { key },
  );
  return page.override;
}

function preview(value: unknown): string {
  const text = JSON.stringify(value);
  return text.length > 140 ? `${text.slice(0, 137)}…` : text;
}

async function plan() {
  const problems = OVERRIDE_RESETS.flatMap((reset) => {
    const def = getPageDef(reset.page);
    return def
      ? resetFieldProblems(def, reset.fields)
      : [`Unknown page "${reset.page}"`];
  });
  if (problems.length > 0) {
    throw new Error(`content/override-resets.ts:\n- ${problems.join("\n- ")}`);
  }
  const touched: {
    page: string;
    override: PageOverrideData;
    fields: string[];
  }[] = [];
  for (const reset of OVERRIDE_RESETS) {
    const override = await getOverride(reset.page);
    const set = overriddenFields(override, reset.fields);
    console.log(`\n${reset.page} — ${reset.reason}`);
    if (set.length === 0 || !override) {
      console.log("  nothing overridden; the code copy already shows");
      continue;
    }
    for (const { field, value } of set) {
      console.log(`  clear ${field}: ${preview(value)}`);
    }
    touched.push({
      page: reset.page,
      override,
      fields: set.map(({ field }) => field),
    });
  }
  return touched;
}

async function apply() {
  const touched = await plan();
  if (touched.length === 0) {
    console.log("\nNothing to clear.");
    return;
  }
  const dir = path.join(
    ".override-backups",
    new Date().toISOString().replace(/[:.]/g, "-"),
  );
  await mkdir(dir, { recursive: true });
  for (const { page, override } of touched) {
    await writeFile(
      path.join(dir, `${encodeURIComponent(page)}.json`),
      `${JSON.stringify(override, null, 2)}\n`,
    );
  }
  console.log(`\nBacked up ${touched.length} page(s) to ${dir}`);
  for (const { page, fields } of touched) {
    await callTool("update_page", {
      key: page,
      patch: buildResetPatch(fields),
    });
    console.log(`  cleared ${fields.join(", ")} on ${page}`);
  }
  console.log(`\nDone. Undo with: npm run cms:sync -- --restore ${dir}`);
}

async function restore(dir: string) {
  const files = (await readdir(dir)).filter((file) => file.endsWith(".json"));
  for (const file of files) {
    const page = decodeURIComponent(file.slice(0, -".json".length));
    const override = JSON.parse(await readFile(path.join(dir, file), "utf8"));
    await callTool("replace_page", { key: page, override });
    console.log(`  restored ${page}`);
  }
}

async function main() {
  if (!token) throw new Error("MCP_API_TOKEN is not set (.env.local)");
  console.log(`Endpoint: ${endpoint}`);
  const args = process.argv.slice(2);
  const restoreAt = args.indexOf("--restore");
  if (restoreAt !== -1) {
    const dir = args[restoreAt + 1];
    if (!dir) throw new Error("--restore needs a backup directory");
    await restore(dir);
  } else if (args.includes("--apply")) {
    await apply();
  } else {
    await plan();
    console.log("\nDry run: nothing changed. Run with --apply to clear.");
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
