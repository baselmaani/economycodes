import type { AppLocale } from "@/i18n/routing";
import { getLocalized } from "@/lib/i18n-content";
import type { Faq } from "@/content/types";
import { FaqAccordionList } from "@/components/faq/FaqAccordionList";

/** FAQs as an accordion, in `locale` (server side, so only that language ships). */
export function FaqAccordion({
  faqs,
  locale,
}: {
  faqs: Pick<Faq, "id" | "question" | "answer">[];
  locale: AppLocale;
}) {
  return (
    <FaqAccordionList
      faqs={faqs.map((faq) => ({
        id: faq.id,
        question: getLocalized(faq.question, locale),
        answer: getLocalized(faq.answer, locale),
      }))}
    />
  );
}
