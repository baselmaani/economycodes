import type { Localized, SourceLink } from "./types";
import { glossaryTerms } from "./glossary-terms";

/**
 * The Swedish accounting glossary at /ordlista: each Swedish term with its
 * English and Arabic equivalents and a short definition per language.
 * Arabic-speaking business owners search for the Swedish word they met in a
 * letter from Skatteverket; the page answers with what it means and what to
 * do. Body text elsewhere links a term with `[F-skatt](term:f-skatt)`.
 * Rendered as a DefinedTermSet.
 */
export interface GlossaryTerm {
  /** Lowercase ASCII, used as the #anchor and in `term:` links. */
  id: string;
  /** The Swedish term as written in official texts. */
  sv: string;
  en: string;
  /** The Arabic term as in the site's Arabic glossary. */
  ar: string;
  /** 25-70 words per language; may hold inline links. */
  definition: Localized<string>;
  /** The service that helps with it, by service key. */
  serviceKey?: string;
  /** Official page the definition rests on, where it states a rule. */
  source?: SourceLink;
}

export { glossaryTerms };

/** Terms in Swedish alphabetical order (å, ä, ö last). */
export function sortedGlossaryTerms(): GlossaryTerm[] {
  const collator = new Intl.Collator("sv");
  return [...glossaryTerms].sort((a, b) => collator.compare(a.sv, b.sv));
}

export function getGlossaryTerm(id: string): GlossaryTerm | undefined {
  return glossaryTerms.find((term) => term.id === id);
}
