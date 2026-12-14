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

/** Every field of an accounting service page rewritten in Phase 12. */
const SERVICE_REWRITE_FIELDS = [
  "seo.title",
  "seo.description",
  "text.heading",
  "text.summary",
  "text.teaser",
  "lists.whoItsFor",
  "lists.whatsIncluded",
  "lists.process",
  "lists.whatToPrepare",
  "blocks.body",
];

const REWRITTEN_SERVICES = [
  "bookkeeping",
  "tax-reporting",
  "payroll",
  "annual-closing",
  "business-registration",
  "investment-establishment",
  "association-formation",
  "feasibility-budget",
  "advisory",
  "contracts",
  "bookkeeping-correction",
  "fortnox-support",
  "car-dealership-accounting",
  "arabic-speaking-accounting",
];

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
    page: "settings:faqs",
    fields: ["collections.items"],
    reason:
      "Code FAQs corrected and extended; a saved list hides every FAQ added in code (2026-12-07).",
  },
  {
    page: "tjanster",
    fields: ["text.intro"],
    reason:
      "Lead names momsdeklaration and the three languages; Arabic terms follow the glossary (2026-12-07).",
  },
  ...["trollhattan", "mellerud"].map((id) => ({
    page: `location:${id}`,
    fields: [
      "seo.description",
      "text.intro",
      "blocks.body",
      "collections.faqs",
    ],
    reason:
      "Office page rewritten for accounting only: marketing section removed, service links and FAQs added (2026-12-07).",
  })),
  ...REWRITTEN_SERVICES.map((key) => ({
    page: `service:${key}`,
    fields: SERVICE_REWRITE_FIELDS,
    reason:
      key === "tax-reporting"
        ? "Retargeted to income tax returns (NE, INK2, K10); VAT moved to /tjanster/momsdeklaration (2026-12-07)."
        : "Rewritten with verified 2026–2027 rules, tables, sources and FAQs (2026-12-07).",
  })),
  {
    page: "bokforingsprogram-bokforing",
    fields: ["seo.title"],
    reason:
      "Dashboard title ran past 60 characters; the coded title fits (2026-12-08).",
  },
  {
    page: "bokforingsprogram-lon",
    fields: ["seo.title"],
    reason:
      "Dashboard title ran past 60 characters; the coded title fits (2026-12-08).",
  },
  {
    page: "home",
    fields: ["text.heroTitle"],
    reason:
      "H1 aligned with the retargeted title: auktoriserad redovisningsbyrå i Sverige (2026-12-14).",
  },
  ...["home", "om-hadi"].map((page) => ({
    page,
    fields: ["seo.ogImage"],
    reason:
      "The 1024×1024 portrait set as social image is cropped by LinkedIn/Facebook; the generated 1200×630 card is used instead (2026-12-14).",
  })),
];
