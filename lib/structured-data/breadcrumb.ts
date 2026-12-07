import { breadcrumbId } from "@/lib/structured-data/webpage";

export interface BreadcrumbTrailItem {
  name: string;
  url: string;
}

/** `trail` ends with the current page, whose URL the list's @id is built from. */
export function buildBreadcrumbJsonLd(trail: BreadcrumbTrailItem[]) {
  const current = trail.at(-1);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    ...(current && { "@id": breadcrumbId(current.url) }),
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
