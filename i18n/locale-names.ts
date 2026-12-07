import { locales, type AppLocale } from "./routing";

/**
 * Each language's name in that language. Render it with `lang={code}` so a
 * screen reader reads "العربية" with an Arabic voice and "Svenska" with a
 * Swedish one, whatever the page's language.
 */
export const localeNames: Record<AppLocale, string> = {
  sv: "Svenska",
  en: "English",
  ar: "العربية",
};

export const localeNameList = locales.map((code) => ({
  code,
  name: localeNames[code],
}));
