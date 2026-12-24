import type { AppLocale } from "@/i18n/routing";
import type { MediaRef } from "@/content/types";
import { getLocalized } from "@/lib/i18n-content";
import { absoluteUrl } from "@/lib/site";

export interface JsonLdImage {
  src: string;
  width: number;
  height: number;
  /** Alt text in the page's language. */
  alt?: string;
}

/** A CMS image with its alt text in one language; undefined when none is picked. */
export function localizedImage(
  image: MediaRef | undefined,
  locale: AppLocale,
): JsonLdImage | undefined {
  return image && { ...image, alt: getLocalized(image.alt, locale) };
}

/** An image on the page. `id` lets the WebPage and its main entity share one node. */
export function buildImageJsonLd(image: JsonLdImage, id?: string) {
  const url = absoluteUrl(image.src);
  return {
    "@type": "ImageObject",
    ...(id && { "@id": id }),
    url,
    contentUrl: url,
    width: image.width,
    height: image.height,
    ...(image.alt && { caption: image.alt }),
  };
}
