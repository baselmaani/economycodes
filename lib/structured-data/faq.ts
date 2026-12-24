import type { AppLocale } from "@/i18n/routing";
import type { Faq } from "@/content/types";
import { getLocalized } from "@/lib/i18n-content";
import { faqId } from "@/lib/structured-data/ids";

/**
 * A page that can carry FAQPage markup: "home", a hub ("tjanster",
 * "digital-marknadsforing", …), "om-hadi", `service:<key>`,
 * `location:<id>` or `article:<id>`.
 */
export type FaqPage = string;

type MarkableFaq = Pick<Faq, "question" | "answer"> & {
  /** Absent for a page's own questions (offices, software pages). */
  scope?: Faq["scope"];
};

/**
 * The one page whose FAQPage markup carries a shared question. Google asks
 * for FAQ content that repeats across a site to be marked up once; the
 * question is still shown wherever it is useful.
 */
export function faqOwner(scope: Faq["scope"]): FaqPage {
  if (scope === "global") return "home";
  if (scope === "digital") return "digital-marknadsforing";
  if ("serviceKey" in scope) return `service:${scope.serviceKey}`;
  return `location:${scope.locationId}`;
}

/** The questions `page` marks up: its own, and shared ones it owns. */
export function faqsToMarkUp<T extends MarkableFaq>(
  faqs: readonly T[],
  page: FaqPage,
): T[] {
  return faqs.filter((faq) => !faq.scope || faqOwner(faq.scope) === page);
}

/**
 * FAQPage for the questions `page` owns, or null when it owns none. Only
 * call this for FAQs that are visibly rendered on the page, per Google's
 * FAQPage guidance.
 */
export function buildFaqJsonLd(
  faqs: readonly MarkableFaq[],
  locale: AppLocale,
  page: FaqPage,
  /** The page's canonical URL. */
  url: string,
) {
  const owned = faqsToMarkUp(faqs, page);
  if (owned.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": faqId(url),
    inLanguage: locale,
    isPartOf: { "@id": url },
    mainEntity: owned.map((faq) => ({
      "@type": "Question",
      name: getLocalized(faq.question, locale),
      acceptedAnswer: {
        "@type": "Answer",
        text: getLocalized(faq.answer, locale),
      },
    })),
  };
}
