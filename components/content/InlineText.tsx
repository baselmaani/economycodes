import { Fragment } from "react";
import NextLink from "next/link";

import { parseInline } from "@/lib/content/inline";
import { resolveLink, type LinkContext } from "@/lib/content/links";

/**
 * Body text with its inline links (lib/content/inline.ts) as real anchors.
 * A link that points nowhere in this language shows as plain text.
 */
export function InlineText({
  text,
  links,
}: {
  text: string;
  links: LinkContext;
}) {
  const segments = parseInline(text);
  return segments.map((segment, index) => {
    if (segment.kind === "text") {
      return <Fragment key={index}>{segment.text}</Fragment>;
    }
    const href = resolveLink(segment.target, links);
    if (!href) return <Fragment key={index}>{segment.text}</Fragment>;
    if (/^https?:\/\//.test(href)) {
      return (
        <a key={index} href={href} rel="noopener">
          {segment.text}
        </a>
      );
    }
    return (
      <NextLink key={index} href={href}>
        {segment.text}
      </NextLink>
    );
  });
}
