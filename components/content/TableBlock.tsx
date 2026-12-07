import type { ContentBlock } from "@/content/types";
import type { LinkContext } from "@/lib/content/links";
import { InlineText } from "@/components/content/InlineText";

/**
 * A data table (deadlines, rates, fees). Scrolls sideways on narrow screens
 * rather than squeezing its columns; the first cell of each row is its
 * header, so screen readers announce it with every value.
 */
export function TableBlock({
  table,
  links,
}: {
  table: Extract<ContentBlock, { type: "table" }>;
  links: LinkContext;
}) {
  return (
    <div className="not-prose border-border my-6 overflow-x-auto rounded-xl border">
      <table className="w-full border-collapse text-start text-sm">
        {table.caption && (
          <caption className="text-muted-foreground border-border border-b px-4 py-3 text-start text-sm">
            {table.caption}
          </caption>
        )}
        <thead className="bg-secondary/60">
          <tr>
            {table.head.map((cell, index) => (
              <th
                key={index}
                scope="col"
                className="px-4 py-2.5 text-start font-semibold"
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-border border-t align-top">
              {row.map((cell, index) =>
                index === 0 ? (
                  <th
                    key={index}
                    scope="row"
                    className="px-4 py-2.5 text-start font-medium"
                  >
                    <InlineText text={cell} links={links} />
                  </th>
                ) : (
                  <td
                    key={index}
                    className="text-muted-foreground [&_a]:text-primary px-4 py-2.5 [&_a]:underline [&_a]:underline-offset-4"
                  >
                    <InlineText text={cell} links={links} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
