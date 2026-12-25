/**
 * Inline links in body text: `[label](target)`, Markdown's own syntax, so
 * existing text needs no migration and a pasted Markdown link just works.
 * A target names a page of the site by what it is, not by its URL, so the
 * link follows the page into every language and survives slug changes:
 *
 *   service:bookkeeping       a service page, by service key
 *   page:/tjanster            a static page, by its route key
 *   office:trollhattan        an office page, by location id
 *   city:boras               a city page, by id (plain text until it is live)
 *   term:f-skatt              a glossary entry on /ordlista
 *   article:accounting-in-sweden-guide   an article, by id
 *   contact / contact:payroll the contact form, optionally with a topic
 *   boknova:lon               a page on boknova.se, by key (content/boknova.ts)
 *   https://…                 an outside page (official sources)
 *
 * Pure and dependency-free: used on the server, in llms-full.txt and in the
 * dashboard's preview.
 */

export type InlineSegment =
  | { kind: "text"; text: string }
  | { kind: "link"; text: string; target: string };

const LINK = /\[([^\]\n]+)\]\(([^)\s]+)\)/g;

export function parseInline(text: string): InlineSegment[] {
  const segments: InlineSegment[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const start = match.index;
    if (start > last) {
      segments.push({ kind: "text", text: text.slice(last, start) });
    }
    segments.push({ kind: "link", text: match[1], target: match[2] });
    last = start + match[0].length;
  }
  if (last < text.length) {
    segments.push({ kind: "text", text: text.slice(last) });
  }
  return segments;
}

/** The text a reader sees, for places that can't hold a link. */
export function toPlainText(text: string): string {
  return text.replace(LINK, "$1");
}

/** Every link target in a text. */
export function linkTargets(text: string): string[] {
  return [...text.matchAll(LINK)].map((match) => match[2]);
}
