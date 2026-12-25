import type { Locale, Localized } from "./types";

/**
 * boknova.se, the software's own site. Its paths differ per language, so
 * every link goes through here; body text uses `boknova:<key>`
 * (lib/content/inline.ts).
 */
export const BOKNOVA_URL = "https://www.boknova.se";

const pages = {
  home: { sv: "/", en: "/en", ar: "/ar" },
  software: {
    sv: "/bokforingsprogram",
    en: "/en/accounting-software-sweden",
    ar: "/ar/accounting-software-sweden",
  },
  fakturering: { sv: "/fakturering", en: "/en/invoicing", ar: "/ar/invoicing" },
  bokforing: { sv: "/bokforing", en: "/en/bookkeeping", ar: "/ar/bookkeeping" },
  lon: { sv: "/lon", en: "/en/payroll", ar: "/ar/payroll" },
  moms: { sv: "/moms", en: "/en/vat", ar: "/ar/vat" },
  kvitton: { sv: "/kvitton", en: "/en/receipts", ar: "/ar/receipts" },
  bokslut: {
    sv: "/bokslut",
    en: "/en/year-end-closing",
    ar: "/ar/year-end-closing",
  },
  agi: {
    sv: "/guider/arbetsgivardeklaration",
    en: "/en/guides/employer-declaration",
    ar: "/ar/guides/employer-declaration",
  },
  ai: { sv: "/integrationer", en: "/en/integrations", ar: "/ar/integrations" },
  arabic: {
    sv: "/bokforing-pa-arabiska",
    en: "/en/accounting-in-arabic",
    ar: "/ar/accounting-in-arabic",
  },
  carDealers: {
    sv: "/bilhandlare",
    en: "/en/car-dealers",
    ar: "/ar/car-dealers",
  },
} satisfies Record<string, Localized<string>>;

export type BoknovaPageKey = keyof typeof pages;

export const boknovaPageKeys = Object.keys(pages) as BoknovaPageKey[];

export function isBoknovaPage(key: string): key is BoknovaPageKey {
  return Object.hasOwn(pages, key);
}

export function getBoknovaUrl(key: BoknovaPageKey, locale: Locale): string {
  return `${BOKNOVA_URL}${pages[key][locale]}`;
}

export const boknovaFooterLabel: Localized<string> = {
  sv: "Boknova – bokföringsprogram",
  en: "Boknova – accounting software",
  ar: "Boknova – برنامج محاسبة",
};
