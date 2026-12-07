/**
 * Dashboard edits to drop once a code rewrite of the same field is live.
 *
 * Copy edited in the dashboard overrides the coded default for good, so
 * after a field is rewritten in content/* (new keyword, corrected facts) its
 * old dashboard value would keep hiding the new text. List the field here in
 * the same commit as the rewrite; after the deploy, `npm run cms:sync` shows
 * what the live dashboard still overrides and `-- --apply` backs it up and
 * clears it (scripts/cms-sync.ts).
 *
 * Field paths: seo.title, seo.description, text.<key>, lists.<key>,
 * blocks.<key>, collections.<key>, images.<key> (keys from the page def).
 */
export interface OverrideReset {
  /** CMS page key (lib/cms/pages). */
  page: string;
  fields: string[];
  /** What changed in code, and when (YYYY-MM-DD). */
  reason: string;
}

export const OVERRIDE_RESETS: OverrideReset[] = [
  {
    page: "home",
    fields: ["seo.title", "seo.description"],
    reason:
      "Retargeted to auktoriserad redovisningsbyrå / accounting firm Sweden / مكتب محاسبة معتمد (2026-12-06).",
  },
  {
    page: "tjanster",
    fields: ["seo.title", "seo.description"],
    reason:
      "Retargeted to redovisningstjänster, leaving redovisningsbyrå to the home page (2026-12-06).",
  },
  {
    page: "digital-marknadsforing",
    fields: ["seo.title"],
    reason: "Title shortened to 60 characters (2026-12-06).",
  },
  {
    page: "systemutveckling",
    fields: ["seo.title", "seo.description"],
    reason: "Title and description shortened to fit results (2026-12-06).",
  },
  {
    page: "home",
    fields: ["text.whyNote", "lists.whoWeHelp"],
    reason:
      "Audit exemption is for small companies, not medium-sized; Arabic audience line rewritten (2026-12-07).",
  },
  {
    page: "service:annual-closing",
    fields: ["blocks.body"],
    reason:
      "Every aktiebolag files an årsredovisning, within seven months (2026-12-07).",
  },
  {
    page: "settings:faqs",
    fields: ["collections.items"],
    reason:
      "Code FAQs corrected and extended; a saved list hides every FAQ added in code (2026-12-07).",
  },
];
