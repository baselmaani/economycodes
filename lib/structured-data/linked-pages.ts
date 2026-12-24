import type { ContentBlock } from "@/content/types";
import { getGlossaryTerm } from "@/content/glossary";
import { linkTargets } from "@/lib/content/inline";
import { resolveLink, type LinkContext } from "@/lib/content/links";
import { absoluteUrl } from "@/lib/site";

/**
 * The services and articles a text links to, as absolute URLs. Relations in
 * the structured data come from the links readers see, so the two agree.
 */
export function linkedPageUrls(text: string, links: LinkContext): string[] {
  const urls = linkTargets(text)
    .filter((target) => /^(service|article):/.test(target))
    .map((target) => resolveLink(target, links))
    .filter((href) => href !== null)
    .map(absoluteUrl);
  return [...new Set(urls)];
}

export interface LinkedTerm {
  /** The Swedish term, its name in the glossary's DefinedTerm node. */
  name: string;
  url: string;
}

/** The glossary terms an article's text links to. */
export function linkedTerms(
  blocks: readonly ContentBlock[],
  links: LinkContext,
): LinkedTerm[] {
  const ids = new Set(
    linkTargets(JSON.stringify(blocks))
      .filter((target) => target.startsWith("term:"))
      .map((target) => target.slice("term:".length)),
  );
  return [...ids].flatMap((id) => {
    const term = getGlossaryTerm(id);
    const href = resolveLink(`term:${id}`, links);
    return term && href ? [{ name: term.sv, url: absoluteUrl(href) }] : [];
  });
}
