import type { ContentBlock } from "@/content/types";
import type { LinkContext } from "@/lib/content/links";
import { InlineText } from "@/components/content/InlineText";
import { TableBlock } from "@/components/content/TableBlock";

/**
 * Renders the ContentBlock union (heading/paragraph/list/disclaimer/table)
 * as plain semantic HTML -- the article and office pages wrap this in a
 * `prose` container, so no manual styling is needed here beyond the
 * disclaimer callout and the table.
 */
export function ArticleBody({
  blocks,
  links,
}: {
  blocks: ContentBlock[];
  /** Resolves the inline links in the text, in the page's language. */
  links: LinkContext;
}) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading": {
            const Tag = block.level === 2 ? "h2" : "h3";
            return <Tag key={index}>{block.text}</Tag>;
          }
          case "paragraph":
            return (
              <p key={index}>
                <InlineText text={block.text} links={links} />
              </p>
            );
          case "list":
            return (
              <ul key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <InlineText text={item} links={links} />
                  </li>
                ))}
              </ul>
            );
          case "disclaimer":
            return (
              <p
                key={index}
                className="text-muted-foreground border-border not-prose mt-8 border-t pt-4 text-sm [&_a]:underline [&_a]:underline-offset-4"
              >
                <InlineText text={block.text} links={links} />
              </p>
            );
          case "table":
            return <TableBlock key={index} table={block} links={links} />;
          default:
            return null;
        }
      })}
    </>
  );
}
