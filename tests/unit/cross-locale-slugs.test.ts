import { describe, expect, it } from "vitest";

import {
  resolveServiceBySlug,
  resolveServiceBySlugInAnyLocale,
} from "@/lib/service-lookup";
import {
  getLocationSlug,
  resolveLocationBySlug,
  resolveLocationBySlugInAnyLocale,
} from "@/lib/location-lookup";
import { servicesList } from "@/content/services";
import { locationPages } from "@/content/location-pages";

const locales = ["sv", "en", "ar"] as const;

/** Every slug value mapped to the ids that use it, in any locale. */
function owners<T>(
  items: readonly T[],
  id: (item: T) => string,
  slugs: (item: T) => string[],
): Map<string, Set<string>> {
  const map = new Map<string, Set<string>>();
  for (const item of items) {
    for (const slug of slugs(item)) {
      map.set(slug, (map.get(slug) ?? new Set()).add(id(item)));
    }
  }
  return map;
}

describe("resolveServiceBySlugInAnyLocale", () => {
  it("finds every service from each locale's slug, encoded or not", () => {
    for (const service of servicesList) {
      for (const locale of locales) {
        const slug = service.slug[locale] ?? service.slug.sv;
        expect(resolveServiceBySlugInAnyLocale(slug)?.key).toBe(service.key);
        expect(
          resolveServiceBySlugInAnyLocale(encodeURIComponent(slug))?.key,
        ).toBe(service.key);
      }
    }
  });

  it("finds a service whose slug only matches another locale", () => {
    const service = servicesList.find(
      (s) => s.slug.en && s.slug.en !== s.slug.sv,
    )!;
    expect(resolveServiceBySlug("en", service.slug.sv)).toBeUndefined();
    expect(resolveServiceBySlugInAnyLocale(service.slug.sv)?.key).toBe(
      service.key,
    );
  });

  it("returns undefined for an unknown slug", () => {
    expect(resolveServiceBySlugInAnyLocale("not-a-real-slug")).toBeUndefined();
  });

  it("never uses one slug for two different services", () => {
    const map = owners(
      servicesList,
      (s) => s.key,
      (s) => locales.map((l) => s.slug[l] ?? s.slug.sv),
    );
    const shared = [...map].filter(([, keys]) => keys.size > 1);
    expect(shared).toEqual([]);
  });
});

describe("resolveLocationBySlugInAnyLocale", () => {
  it("finds every office from each locale's slug, encoded or not", () => {
    for (const page of locationPages) {
      for (const locale of locales) {
        const slug = getLocationSlug(locale, page);
        expect(resolveLocationBySlug(locale, slug)?.locationId).toBe(
          page.locationId,
        );
        expect(
          resolveLocationBySlugInAnyLocale(encodeURIComponent(slug))
            ?.locationId,
        ).toBe(page.locationId);
      }
    }
  });

  it("returns undefined for an unknown slug", () => {
    expect(resolveLocationBySlugInAnyLocale("not-a-real-slug")).toBeUndefined();
  });

  it("never uses one slug for two different offices", () => {
    const map = owners(
      locationPages,
      (p) => p.locationId,
      (p) => locales.map((l) => getLocationSlug(l, p)),
    );
    const shared = [...map].filter(([, ids]) => ids.size > 1);
    expect(shared).toEqual([]);
  });
});
