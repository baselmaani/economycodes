/**
 * Copies the articles in content/articles/* into the Neon database so they
 * can be edited from the admin dashboard.
 *
 *   npm run cms:seed            # adds missing articles, leaves existing rows alone
 *   npm run cms:seed -- --force # overwrites rows with the content/ version
 *   npm run cms:seed -- --force --only=id-a,id-b
 *                               # overwrites only these articles, e.g. the
 *                               # ones a commit rewrote in content/articles
 *
 * The live site caches its article list, and this script writes to the
 * database directly, outside Next. With MCP_API_TOKEN set it then re-saves
 * one written article through the site's MCP endpoint, which clears that
 * cache; without it, the site keeps showing the old articles (and old slugs)
 * until an article is saved in the dashboard or the next deploy.
 */
import { loadEnvConfig } from "@next/env";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

import { articles } from "@/content/articles/meta";
import { articleBodies } from "@/content/articles/body";
import { articlesTable } from "@/lib/db/schema";
import { toArticleInput } from "@/lib/cms/article-json";
import { articleInputSchema, formatIssues } from "@/lib/cms/schemas";

import { callTool, mcpEndpoint, mcpToken } from "./mcp-client";

loadEnvConfig(process.cwd());

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set (.env.local)");
  const force = process.argv.includes("--force");
  const onlyArg = process.argv.find((arg) => arg.startsWith("--only="));
  const only = onlyArg ? onlyArg.slice("--only=".length).split(",") : null;
  const unknown = only?.filter((id) => !articles.some((a) => a.id === id));
  if (unknown?.length) {
    throw new Error(`--only: no article with id ${unknown.join(", ")}`);
  }
  const db = drizzle(neon(url));
  const written: string[] = [];

  for (const meta of articles) {
    if (only && !only.includes(meta.id)) continue;
    const parsed = articleInputSchema.safeParse(
      toArticleInput({
        ...meta,
        status: "published",
        body: articleBodies[meta.id] ?? { sv: [] },
        seo: {},
      }),
    );
    if (!parsed.success) {
      throw new Error(`${meta.id}: ${formatIssues(parsed.error).join("; ")}`);
    }
    const article = parsed.data;
    const values = { ...article, updatedAt: article.updatedAt ?? null };
    const insert = db.insert(articlesTable).values(values);
    const result = force
      ? await insert.onConflictDoUpdate({
          target: articlesTable.id,
          set: { ...values, modifiedAt: new Date() },
        })
      : await insert.onConflictDoNothing();
    if (result.rowCount) written.push(meta.id);
    console.log(
      `${result.rowCount ? (force ? "upserted" : "added  ") : "skipped"}  ${meta.id}`,
    );
  }

  if (written.length > 0) await refreshLiveArticles(written[0]);
}

/**
 * Clears the live site's article cache: an empty patch re-saves the article
 * unchanged, and every save invalidates the whole article list.
 */
async function refreshLiveArticles(id: string) {
  if (!mcpToken()) {
    console.warn(
      "MCP_API_TOKEN is not set: the live site shows the old articles until one is saved in the dashboard or the next deploy.",
    );
    return;
  }
  await callTool("update_article", { id, patch: {} });
  console.log(`refreshed the live article cache (${mcpEndpoint()})`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
