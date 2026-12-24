import type { AppLocale } from "@/i18n/routing";
import { APP_LOGIN_URL, SOFTWARE_NAME } from "@/content/software";
import { SOFTWARE_ID, orgRef } from "@/lib/structured-data/ids";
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
 * The Economy Codes accounting app: runs in the browser, published by the
 * site's Organization node. No `offers`: there is no public price list.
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
    publisher: orgRef,
    provider: orgRef,
    featureList: features,
    ...(screenshot && { screenshot: buildImageJsonLd(screenshot) }),
    // The app itself, where customers sign in.
    sameAs: APP_LOGIN_URL,
  };
}
