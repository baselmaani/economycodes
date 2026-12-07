import { describe, expect, it } from "vitest";

import { faqs } from "@/content/faqs";
import { articles } from "@/content/articles/meta";
import { articleBodies } from "@/content/articles/body";
import { servicesList } from "@/content/services";
import { cityPages } from "@/content/city-pages";
import { glossaryTerms } from "@/content/glossary";
import { pageDefs } from "@/lib/cms/pages";
import type { ContentBlock } from "@/content/types";
import { contentBlockSchema } from "@/lib/cms/schemas";
import { linkTargets, parseInline, toPlainText } from "@/lib/content/inline";
import { linkTargetProblem, resolveLink } from "@/lib/content/links";
import { blocksToMarkdown } from "@/lib/content/markdown";

describe("inline links", () => {
  it("splits text around [label](target) links", () => {
    expect(
      parseInline(
        "Se [bokföring](service:bookkeeping) och [Skatteverket](https://skatteverket.se).",
      ),
    ).toEqual([
      { kind: "text", text: "Se " },
      { kind: "link", text: "bokföring", target: "service:bookkeeping" },
      { kind: "text", text: " och " },
      { kind: "link", text: "Skatteverket", target: "https://skatteverket.se" },
      { kind: "text", text: "." },
    ]);
    expect(toPlainText("Läs [mer](page:/tjanster)!")).toBe("Läs mer!");
    expect(parseInline("Inga länkar")).toEqual([
      { kind: "text", text: "Inga länkar" },
    ]);
  });

  it("resolves each kind of target in the reader's language", () => {
    expect(resolveLink("service:bookkeeping", { locale: "sv" })).toBe(
      "/tjanster/bokforing",
    );
    expect(resolveLink("page:/tjanster", { locale: "en" })).toBe(
      "/en/services",
    );
    expect(resolveLink("office:trollhattan", { locale: "sv" })).toBe(
      "/redovisningsbyra/trollhattan",
    );
    expect(resolveLink("contact:payroll", { locale: "sv" })).toContain(
      "/kontakt?amne=payroll",
    );
    const article = articles[0];
    expect(
      resolveLink(`article:${article.id}`, { locale: "en", articles }),
    ).toBe(`/en/insights/${article.slug.en}`);
  });

  it("points nowhere for unknown targets and untranslated articles", () => {
    expect(resolveLink("service:nope", { locale: "sv" })).toBeNull();
    expect(resolveLink("page:/nope", { locale: "sv" })).toBeNull();
    expect(resolveLink("javascript:alert(1)", { locale: "sv" })).toBeNull();
    expect(
      resolveLink("article:x", {
        locale: "ar",
        articles: [{ id: "x", slug: { sv: "bara-svenska" } }],
      }),
    ).toBeNull();
  });

  it("refuses a block whose link can never resolve", () => {
    const ok = { type: "paragraph", text: "Se [lön](service:payroll)." };
    const bad = { type: "paragraph", text: "Se [lön](service:lon)." };
    expect(contentBlockSchema.safeParse(ok).success).toBe(true);
    expect(contentBlockSchema.safeParse(bad).success).toBe(false);
    expect(linkTargetProblem("mailto:x@y.se")).toMatch(/Unknown link/);
  });

  it("requires every table row to match the header", () => {
    const table = {
      type: "table",
      head: ["Period", "Deadline"],
      rows: [["Månadsmoms", "12:e"], ["Kvartal"]],
    };
    expect(contentBlockSchema.safeParse(table).success).toBe(false);
    table.rows[1].push("12:e i andra månaden");
    expect(contentBlockSchema.safeParse(table).success).toBe(true);
  });

  it("writes links and tables as Markdown for llms-full.txt", () => {
    const blocks: ContentBlock[] = [
      { type: "paragraph", text: "Se [lön](service:payroll)." },
      {
        type: "table",
        caption: "Moms",
        head: ["Period", "Deadline"],
        rows: [["Månad", "12:e | 26:e"]],
      },
    ];
    const [paragraph, table] = blocksToMarkdown(blocks, { locale: "sv" });
    expect(paragraph).toMatch(
      /^Se \[lön\]\(https:\/\/[^)]+\/tjanster\/loneadministration\)\.$/,
    );
    expect(table).toBe(
      "**Moms**\n\n| Period | Deadline |\n| --- | --- |\n| Månad | 12:e \\| 26:e |",
    );
  });
});

describe("links in coded content", () => {
  function texts(blocks: ContentBlock[] = []): string[] {
    return blocks.flatMap((block) => {
      switch (block.type) {
        case "list":
          return block.items;
        case "table":
          return block.rows.flat();
        case "heading":
          return [];
        default:
          return [block.text];
      }
    });
  }

  it("all point somewhere", () => {
    const all = [
      ...servicesList.flatMap((service) =>
        Object.values(service.body).flatMap(texts),
      ),
      ...Object.values(articleBodies).flatMap((body) =>
        Object.values(body ?? {}).flatMap(texts),
      ),
      ...pageDefs.flatMap((def) =>
        def.blocks.flatMap((field) =>
          Object.values(field.default).flatMap(texts),
        ),
      ),
      ...faqs.flatMap((faq) => Object.values(faq.answer)),
      ...glossaryTerms.flatMap((term) => Object.values(term.definition)),
      ...cityPages.flatMap((page) => [
        ...Object.values(page.body).flatMap(texts),
        ...page.faqs.flatMap((faq) => Object.values(faq.answer)),
      ]),
    ];
    const ids = new Set(articles.map((article) => article.id));
    for (const text of all) {
      for (const target of linkTargets(text)) {
        expect(linkTargetProblem(target), target).toBeNull();
        if (target.startsWith("article:")) {
          expect(ids.has(target.slice("article:".length)), target).toBe(true);
        }
      }
    }
  });
});
