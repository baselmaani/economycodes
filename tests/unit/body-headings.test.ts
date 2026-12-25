import { describe, expect, it } from "vitest";

import { servicesList } from "@/content/services";
import { getBodyHeadings } from "@/lib/content/headings";

describe("getBodyHeadings", () => {
  it("lists headings with their position and an id from the text", () => {
    expect(
      getBodyHeadings([
        { type: "paragraph", text: "Intro" },
        { type: "heading", level: 2, text: "Så arbetar vi med dig" },
        { type: "heading", level: 3, text: "الخدمات بالعربية" },
      ]),
    ).toEqual([
      {
        index: 1,
        level: 2,
        text: "Så arbetar vi med dig",
        id: "sa-arbetar-vi-med-dig",
      },
      {
        index: 2,
        level: 3,
        text: "الخدمات بالعربية",
        id: "الخدمات-بالعربية",
      },
    ]);
  });

  it("keeps ids unique when headings repeat or have no letters", () => {
    const ids = getBodyHeadings([
      { type: "heading", level: 2, text: "Moms" },
      { type: "heading", level: 2, text: "Moms" },
      { type: "heading", level: 2, text: "Moms 2" },
      { type: "heading", level: 2, text: "?" },
    ]).map((heading) => heading.id);
    expect(ids).toEqual(["moms", "moms-2", "moms-2-2", "section"]);
  });

  it("gives every service heading a unique id in every language", () => {
    for (const service of servicesList) {
      for (const body of Object.values(service.body)) {
        const ids = getBodyHeadings(body ?? []).map((heading) => heading.id);
        expect(new Set(ids).size, service.key).toBe(ids.length);
      }
    }
  });
});
