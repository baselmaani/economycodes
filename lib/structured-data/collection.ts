import { itemListId } from "@/lib/structured-data/ids";

export interface ListEntry {
  name: string;
  url: string;
}

/**
 * The pages a hub links to, in the order shown. Null when there are none, so
 * an empty article index doesn't claim a list.
 */
export function buildItemListJsonLd(pageUrl: string, entries: ListEntry[]) {
  if (entries.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": itemListId(pageUrl),
    numberOfItems: entries.length,
    itemListElement: entries.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      url: entry.url,
    })),
  };
}
