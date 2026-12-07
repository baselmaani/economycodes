import { describe, expect, it } from "vitest";

import { glossaryTerms, sortedGlossaryTerms } from "@/content/glossary";
import { services } from "@/content/services";
import { toPlainText } from "@/lib/content/inline";
import { resolveLink } from "@/lib/content/links";

const LOCALES = ["sv", "en", "ar"] as const;

const wordCount = (text: string) =>
  toPlainText(text).split(/\s+/).filter(Boolean).length;

describe("glossary (/ordlista)", () => {
  it("has a full set of terms with unique ASCII ids", () => {
    expect(glossaryTerms.length).toBeGreaterThanOrEqual(40);
    const ids = glossaryTerms.map((term) => term.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    const names = glossaryTerms.map((term) => term.sv.toLowerCase());
    expect(new Set(names).size).toBe(names.length);
  });

  it("defines every term in every language, briefly", () => {
    for (const term of glossaryTerms) {
      expect(term.en, term.id).toBeTruthy();
      expect(term.ar, term.id).toBeTruthy();
      for (const locale of LOCALES) {
        const words = wordCount(term.definition[locale] ?? "");
        expect(words, `${term.id}.${locale}`).toBeGreaterThanOrEqual(15);
        expect(words, `${term.id}.${locale}`).toBeLessThanOrEqual(90);
      }
    }
  });

  it("points only at services and sources that exist", () => {
    for (const term of glossaryTerms) {
      if (term.serviceKey) {
        expect(services[term.serviceKey], term.id).toBeDefined();
      }
      if (term.source) expect(term.source.url).toMatch(/^https:\/\//);
    }
  });

  it("sorts in Swedish order, å ä ö last", () => {
    const sorted = sortedGlossaryTerms().map((term) => term.sv);
    const firstNordic = sorted.findIndex((name) => /^[ÅÄÖåäö]/.test(name));
    if (firstNordic !== -1) {
      expect(sorted.slice(firstNordic).every((n) => /^[ÅÄÖåäö]/.test(n))).toBe(
        true,
      );
    }
  });

  it("resolves term: links to the term's anchor in each language", () => {
    const id = glossaryTerms[0].id;
    expect(resolveLink(`term:${id}`, { locale: "sv" })).toBe(`/ordlista#${id}`);
    expect(resolveLink(`term:${id}`, { locale: "en" })).toBe(
      `/en/accounting-glossary#${id}`,
    );
    expect(resolveLink(`term:${id}`, { locale: "ar" })).toBe(
      `/ar/قاموس-المحاسبة#${id}`,
    );
    expect(resolveLink("term:finns-inte", { locale: "sv" })).toBeNull();
  });
});
