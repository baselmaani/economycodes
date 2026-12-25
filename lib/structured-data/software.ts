import type { AppLocale } from "@/i18n/routing";
import { BOKNOVA_URL, getBoknovaUrl } from "@/content/boknova";
import { SOFTWARE_NAME } from "@/content/software";
import { SOFTWARE_ID } from "@/lib/structured-data/ids";
import {
  buildImageJsonLd,
  type JsonLdImage,
} from "@/lib/structured-data/image";

/**
 * The product as feature pages refer to it: the same entity as the overview
 * page's full node, never a product per feature.
 */
export function buildSoftwareRef(overviewUrl: string) {
  return {
    "@type": "WebApplication",
    "@id": SOFTWARE_ID,
    name: SOFTWARE_NAME,
    url: overviewUrl,
  };
}

/**
 * Boknova: runs in the browser, published by the sister company Boknova AB
 * under the @id its own site uses. No `offers`: there is no public price list.
 */
export function buildSoftwareApplicationJsonLd({
  locale,
  description,
  url,
  features,
  screenshot,
}: {
  locale: AppLocale;
  description: string;
  url: string;
  features: string[];
  screenshot?: JsonLdImage;
}) {
  return {
    "@context": "https://schema.org",
    ...buildSoftwareRef(url),
    description,
    mainEntityOfPage: { "@id": url },
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Accounting software",
    operatingSystem: "Web",
    inLanguage: locale,
    // Built for Swedish bookkeeping rules (BAS, SIE, Skatteverket files).
    countriesSupported: "SE",
    publisher: {
      "@type": "Organization",
      "@id": `${BOKNOVA_URL}/#organization`,
      name: "Boknova AB",
      url: BOKNOVA_URL,
    },
    featureList: features,
    ...(screenshot && { screenshot: buildImageJsonLd(screenshot) }),
    // The product's own site.
    sameAs: getBoknovaUrl("home", locale),
  };
}
