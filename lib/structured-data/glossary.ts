import type { AppLocale } from "@/i18n/routing";
import type { GlossaryTerm } from "@/content/glossary";
import { getLocalized } from "@/lib/i18n-content";
import { toPlainText } from "@/lib/content/inline";
import { orgRef } from "@/lib/structured-data/ids";

/**
 * The glossary as a DefinedTermSet: each Swedish term a DefinedTerm with
 * its English and Arabic names as alternateName and its own #anchor URL.
 */
export function buildGlossaryJsonLd({
  terms,
  locale,
  url,
  name,
  description,
}: {
  terms: GlossaryTerm[];
  locale: AppLocale;
  url: string;
  name: string;
  description: string;
}) {
  const setId = `${url}#ordlista`;
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": setId,
    name,
    description,
    url,
    inLanguage: locale,
    publisher: orgRef,
    hasDefinedTerm: terms.map((term) => ({
      "@type": "DefinedTerm",
      "@id": `${url}#${term.id}`,
      name: term.sv,
      alternateName: [term.en, term.ar],
      termCode: term.id,
      description: toPlainText(getLocalized(term.definition, locale)),
      url: `${url}#${term.id}`,
      inDefinedTermSet: setId,
    })),
  };
}
