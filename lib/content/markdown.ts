import type { ContentBlock } from "@/content/types";
import { siteUrl } from "@/lib/site";
import { parseInline } from "@/lib/content/inline";
import { resolveLink, type LinkContext } from "@/lib/content/links";

/** Body text as Markdown, its inline links made absolute (or plain text). */
export function inlineToMarkdown(text: string, links: LinkContext): string {
  return parseInline(text)
    .map((segment) => {
      if (segment.kind === "text") return segment.text;
      const href = resolveLink(segment.target, links);
      return href
        ? `[${segment.text}](${new URL(href, siteUrl).href})`
        : segment.text;
    })
    .join("");
}

function tableCell(text: string, links: LinkContext): string {
  return inlineToMarkdown(text, links)
    .replace(/\|/g, "\\|")
    .replace(/\n/g, " ");
}

/**
 * Body blocks as Markdown, for /llms-full.txt. Headings sit `headingOffset`
 * levels below their own level, under the section's heading.
 */
export function blocksToMarkdown(
  blocks: ContentBlock[],
  links: LinkContext,
  headingOffset = 2,
): string[] {
  return blocks.map((block) => {
    switch (block.type) {
      case "heading":
        return `${"#".repeat(block.level + headingOffset)} ${block.text}`;
      case "list":
        return block.items
          .map((item) => `- ${inlineToMarkdown(item, links)}`)
          .join("\n");
      case "disclaimer":
        return `> ${inlineToMarkdown(block.text, links)}`;
      case "table": {
        const row = (cells: string[]) =>
          `| ${cells.map((cell) => tableCell(cell, links)).join(" | ")} |`;
        return [
          ...(block.caption ? [`**${block.caption}**`, ""] : []),
          row(block.head),
          `| ${block.head.map(() => "---").join(" | ")} |`,
          ...block.rows.map(row),
        ].join("\n");
      }
      default:
        return inlineToMarkdown(block.text, links);
    }
  });
}
