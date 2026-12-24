import type { AppLocale } from "@/i18n/routing";
import { getPageContent } from "@/lib/cms/content";
import { getPageDef } from "@/lib/cms/pages";
import { getLocalized } from "@/lib/i18n-content";
import {
  buildWebPageJsonLd,
  type WebPageJsonLdOptions,
} from "@/lib/structured-data/webpage";
import { latest } from "@/lib/seo/indexable";
import { JsonLd } from "@/components/seo/JsonLd";

/**
 * WebPage JSON-LD for a CMS page, named and described by its SEO title and
 * description as edited in the dashboard. `dateModified` is the later of the
 * last dashboard save and the date the coded copy changed, and is left out
 * when neither is known.
 */
export async function PageJsonLd({
  pageKey,
  locale,
  ...options
}: Omit<WebPageJsonLdOptions, "name" | "description" | "locale"> & {
  pageKey: string;
  locale: AppLocale;
}) {
  const { seo, modifiedAt } = await getPageContent(pageKey);
  const updated = getPageDef(pageKey)?.updated;
  return (
    <JsonLd
      data={buildWebPageJsonLd({
        dateModified: updated ? latest(updated, modifiedAt) : modifiedAt,
        ...options,
        locale,
        name: getLocalized(seo.title, locale),
        description: getLocalized(seo.description, locale),
      })}
    />
  );
}
