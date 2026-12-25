import { describe, expect, it } from "vitest";

import { boknovaPageKeys, getBoknovaUrl } from "@/content/boknova";
import { APP_LOGIN_URL, softwarePageList } from "@/content/software";
import * as softwareCopy from "@/content/software-pages";
import { softwareShotAlt } from "@/content/software-screenshots";
import { softwarePageDefs } from "@/lib/cms/pages/software";
import { linkTargetProblem, resolveLink } from "@/lib/content/links";
import { buildSoftwareApplicationJsonLd } from "@/lib/structured-data/software";

const LOCALES = ["sv", "en", "ar"] as const;

describe("links to boknova.se", () => {
  it("gives every page an address in the reader's language", () => {
    for (const key of boknovaPageKeys) {
      expect(getBoknovaUrl(key, "sv")).toMatch(
        /^https:\/\/www\.boknova\.se\/(?!en\b|ar\b)/,
      );
      for (const locale of ["en", "ar"] as const) {
        expect(getBoknovaUrl(key, locale)).toMatch(
          new RegExp(`^https://www\\.boknova\\.se/${locale}(/|$)`),
        );
      }
    }
  });

  it("resolves boknova: targets in body text and rejects unknown ones", () => {
    expect(resolveLink("boknova:lon", { locale: "en" })).toBe(
      "https://www.boknova.se/en/payroll",
    );
    expect(linkTargetProblem("boknova:lon")).toBeNull();
    expect(resolveLink("boknova:nope", { locale: "sv" })).toBeNull();
    expect(linkTargetProblem("boknova:nope")).toContain("nope");
  });
});

describe("software copy", () => {
  const text = JSON.stringify([
    softwareCopy,
    softwarePageList,
    softwareShotAlt,
    softwarePageDefs,
  ]);

  it("calls the software Boknova, not by its former name", () => {
    // Left: the company (AB) and the one mention of the former name.
    const left = text.replace(/Economy Codes (AB|Faktura)/g, "");
    expect(left).not.toContain("Economy Codes");
    expect(text).not.toContain("app.economycodes.com");
    expect(APP_LOGIN_URL).toBe("https://app.boknova.se/");
  });

  it("mentions no prices", () => {
    expect(text).not.toMatch(/\b(gratis|free of charge|for free|kr\/mån)\b/i);
    expect(text).not.toMatch(/مجان/);
  });

  it("names Boknova AB as the publisher in the structured data", () => {
    for (const locale of LOCALES) {
      const node = buildSoftwareApplicationJsonLd({
        locale,
        description: "…",
        url: "https://example.com/",
        features: [],
      });
      expect(node.name).toBe("Boknova");
      expect(node.publisher.name).toBe("Boknova AB");
      expect(node.sameAs).toBe(getBoknovaUrl("home", locale));
      expect(node).not.toHaveProperty("provider");
    }
  });
});
