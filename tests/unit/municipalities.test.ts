import { describe, expect, it } from "vitest";

import { counties, municipalities } from "@/content/municipalities";
import { locationPages } from "@/content/location-pages";
import { locations } from "@/content/locations";

describe("counties and municipalities (SCB 2026)", () => {
  it("has all 21 counties and 290 municipalities", () => {
    expect(counties).toHaveLength(21);
    expect(municipalities).toHaveLength(290);
  });

  it("has unique codes, each municipality under its own county", () => {
    const countyCodes = counties.map((county) => county.code);
    expect(new Set(countyCodes).size).toBe(countyCodes.length);
    const codes = municipalities.map((m) => m.code);
    expect(new Set(codes).size).toBe(codes.length);
    for (const county of counties) {
      expect(county.code).toMatch(/^\d{2}$/);
      for (const municipality of county.municipalities) {
        expect(municipality.code, municipality.name).toMatch(
          new RegExp(`^${county.code}\\d{2}$`),
        );
      }
    }
  });

  it("names every county in every language", () => {
    for (const county of counties) {
      for (const locale of ["sv", "en", "ar"] as const) {
        expect(county.name[locale], `${county.code}.${locale}`).toBeTruthy();
      }
    }
  });

  it("places each office in its own municipality", () => {
    for (const page of locationPages) {
      const municipality = municipalities.find(
        (m) => m.code === page.municipalityCode,
      );
      const office = locations.find((l) => l.id === page.locationId);
      expect(municipality, page.locationId).toBeDefined();
      expect(municipality!.name).toBe(office!.city);
    }
  });
});
