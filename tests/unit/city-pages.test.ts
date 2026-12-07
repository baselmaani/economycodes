import { describe, expect, it } from "vitest";

import { cityPages, type CityPage } from "@/content/city-pages";
import { faqs } from "@/content/faqs";
import { locationPages } from "@/content/location-pages";
import { municipalities } from "@/content/municipalities";
import type { ContentBlock } from "@/content/types";
import { toPlainText } from "@/lib/content/inline";

/**
 * City pages must each be written for their city: thin pages that only swap
 * the city name are what search engines treat as doorway pages.
 */

const LOCALES = ["sv", "en", "ar"] as const;

function blockText(block: ContentBlock): string {
  switch (block.type) {
    case "list":
      return block.items.join(" ");
    case "table":
      return [block.caption ?? "", ...block.head, ...block.rows.flat()].join(
        " ",
      );
    default:
      return block.text;
  }
}

function words(text: string): string[] {
  return toPlainText(text)
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

/** The page's Swedish copy, the city's own names removed. */
function swedishWords(page: CityPage): string[] {
  const names = new Set(words(page.cityName.sv));
  const text = [
    page.intro.sv,
    ...page.body.sv.map(blockText),
    ...page.faqs.flatMap((faq) => [faq.question.sv, faq.answer.sv]),
  ].join(" ");
  return words(text).filter((word) => !names.has(word));
}

/** Word trigrams: shared sentences count, shared vocabulary alone doesn't. */
function shingles(list: string[]): Set<string> {
  const out = new Set<string>();
  for (let i = 0; i + 2 < list.length; i++) {
    out.add(`${list[i]} ${list[i + 1]} ${list[i + 2]}`);
  }
  return out;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  let shared = 0;
  for (const item of a) if (b.has(item)) shared++;
  return shared / (a.size + b.size - shared || 1);
}

describe("city pages", () => {
  it("each have a municipality of their own, never an office's", () => {
    const codes = new Set(municipalities.map((m) => m.code));
    const officeCodes = new Set(locationPages.map((p) => p.municipalityCode));
    const officeIds = new Set(locationPages.map((p) => p.locationId));
    const seen = new Set<string>();
    for (const page of cityPages) {
      expect(codes.has(page.municipalityCode), page.id).toBe(true);
      expect(officeCodes.has(page.municipalityCode), page.id).toBe(false);
      expect(seen.has(page.municipalityCode), page.id).toBe(false);
      seen.add(page.municipalityCode);
      expect(officeIds.has(page.nearestOfficeId), page.id).toBe(true);
      expect(page.id).toMatch(/^[a-z0-9-]+$/);
      expect(page.lastReviewed).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("share no slug with each other or an office, in any language", () => {
    for (const locale of LOCALES) {
      const slugs = [...locationPages, ...cityPages].map((p) => p.slug[locale]);
      expect(new Set(slugs).size, locale).toBe(slugs.length);
    }
  });

  it("have full copy within search-result limits in every language", () => {
    for (const page of cityPages) {
      for (const locale of LOCALES) {
        const where = `${page.id}.${locale}`;
        expect(page.metaTitle[locale]!.length, where).toBeLessThanOrEqual(44);
        const description = page.metaDescription[locale]!.length;
        expect(description, where).toBeGreaterThanOrEqual(70);
        expect(description, where).toBeLessThanOrEqual(160);
        expect(page.title[locale], where).toBeTruthy();
        expect(page.body[locale]?.length, where).toBe(page.body.sv.length);
        for (const contact of page.localContacts) {
          expect(contact.role[locale], where).toBeTruthy();
        }
        for (const fact of page.localFacts) {
          expect(fact.text[locale], where).toBeTruthy();
        }
      }
      const intro = words(page.intro.sv).length;
      expect(intro, `${page.id} intro`).toBeGreaterThanOrEqual(40);
      expect(intro, `${page.id} intro`).toBeLessThanOrEqual(75);
    }
  });

  it("are long enough and cite local sources", () => {
    for (const page of cityPages) {
      expect(swedishWords(page).length, page.id).toBeGreaterThanOrEqual(350);
      expect(page.localContacts.length, page.id).toBeGreaterThanOrEqual(2);
      expect(page.localFacts.length, page.id).toBeGreaterThanOrEqual(1);
      for (const { url } of [
        ...page.localContacts,
        ...page.localFacts.map((fact) => fact.source),
      ]) {
        expect(url, page.id).toMatch(/^https:\/\//);
      }
    }
  });

  it("have FAQs of their own", () => {
    const taken = new Set([
      ...faqs.map((faq) => faq.id),
      ...locationPages.flatMap((p) => p.faqs.map((faq) => faq.id)),
    ]);
    for (const page of cityPages) {
      expect(page.faqs.length, page.id).toBeGreaterThanOrEqual(3);
      for (const faq of page.faqs) {
        expect(faq.id).toMatch(new RegExp(`^faq-city-${page.id}-`));
        expect(taken.has(faq.id), faq.id).toBe(false);
        taken.add(faq.id);
        for (const locale of LOCALES) {
          expect(faq.question[locale], `${faq.id}.${locale}`).toBeTruthy();
          expect(faq.answer[locale], `${faq.id}.${locale}`).toBeTruthy();
        }
      }
    }
  });

  it("don't repeat each other's text", () => {
    const sets = cityPages.map((page) => ({
      id: page.id,
      shingles: shingles(swedishWords(page)),
    }));
    for (let i = 0; i < sets.length; i++) {
      for (let j = i + 1; j < sets.length; j++) {
        const overlap = jaccard(sets[i].shingles, sets[j].shingles);
        expect(
          overlap,
          `${sets[i].id} vs ${sets[j].id}: ${overlap.toFixed(2)}`,
        ).toBeLessThan(0.35);
      }
    }
  });
});
