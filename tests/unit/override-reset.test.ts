import { describe, expect, it } from "vitest";

import { OVERRIDE_RESETS } from "@/content/override-resets";
import { getPageDef } from "@/lib/cms/pages";
import { mergeOverridePatch } from "@/lib/cms/override";
import {
  buildResetPatch,
  overriddenFields,
  resetFieldProblems,
} from "@/lib/cms/override-reset";

describe("override resets", () => {
  const override = {
    seo: { title: { sv: "Gammal titel" }, description: { sv: "Kvar" } },
    text: { heroTitle: { sv: "Gammal", en: "Old" }, heroLead: { sv: "Kvar" } },
    collections: { faqs: [] },
  };

  it("clears exactly the listed fields and keeps the rest", () => {
    const fields = ["seo.title", "text.heroTitle", "collections.faqs"];
    expect(overriddenFields(override, fields).map((f) => f.field)).toEqual(
      fields,
    );
    expect(mergeOverridePatch(override, buildResetPatch(fields))).toEqual({
      seo: { description: { sv: "Kvar" } },
      text: { heroLead: { sv: "Kvar" } },
    });
  });

  it("reports nothing for fields the dashboard never set", () => {
    expect(overriddenFields(override, ["text.other"])).toEqual([]);
    expect(overriddenFields(null, ["seo.title"])).toEqual([]);
  });

  it("names only real pages and fields in the manifest", () => {
    for (const reset of OVERRIDE_RESETS) {
      const def = getPageDef(reset.page);
      expect(def, reset.page).toBeDefined();
      expect(resetFieldProblems(def!, reset.fields)).toEqual([]);
    }
    const home = getPageDef("home")!;
    expect(resetFieldProblems(home, ["text.nope", "title"])).toHaveLength(2);
  });
});
