import type { AppLocale } from "@/i18n/routing";
import { getPageContent } from "@/lib/cms/content";
import { getLocalized } from "@/lib/i18n-content";
import {
  buildWebPageJsonLd,
  type WebPageJsonLdOptions,
} from "@/lib/structured-data/webpage";
import { JsonLd } from "@/components/seo/JsonLd";

/**
 * WebPage JSON-LD for a CMS page, named and described by its SEO title and
 * description as edited in the dashboard.
 */
export async function PageJsonLd({
  pageKey,
  locale,
  ...options
}: Omit<WebPageJsonLdOptions, "name" | "description" | "locale"> & {
  pageKey: string;
  locale: AppLocale;
}) {
  const { seo } = await getPageContent(pageKey);
  return (
    <JsonLd
      data={buildWebPageJsonLd({
        ...options,
        locale,
        name: getLocalized(seo.title, locale),
        description: getLocalized(seo.description, locale),
      })}
    />
  );
}
