import type { ContentBlock } from "@/content/types";
import { slugify } from "@/lib/cms/article-json";

export interface BodyHeading {
  /** Position in the body, to match the heading when rendering it. */
  index: number;
  level: 2 | 3;
  text: string;
  /** Unique on the page; used as the heading's id and in "#" links. */
  id: string;
}

/** The headings of a body text, each with an anchor id made from its text. */
export function getBodyHeadings(blocks: ContentBlock[]): BodyHeading[] {
  const used = new Set<string>();
  return blocks.flatMap((block, index) => {
    if (block.type !== "heading") return [];
    const base = slugify(block.text) || "section";
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return [{ index, level: block.level, text: block.text, id }];
  });
}
