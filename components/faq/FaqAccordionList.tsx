"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * The accordion itself. Takes the questions in the page's language only:
 * client props travel in the page's RSC payload, and passing every
 * translation tripled that for each FAQ (components/faq/FaqAccordion.tsx
 * picks the language on the server).
 */
export function FaqAccordionList({ faqs }: { faqs: FaqItem[] }) {
  if (faqs.length === 0) return null;

  return (
    // hiddenUntilFound keeps every closed answer in the server-rendered HTML
    // (as hidden="until-found") instead of unmounting it: crawlers and AI
    // answer engines that don't run JS can read the answers the FAQPage
    // JSON-LD describes, and the browser's find-in-page can open them.
    <Accordion
      hiddenUntilFound
      className="border-border w-full divide-y rounded-2xl border"
    >
      {faqs.map((faq) => (
        <AccordionItem key={faq.id} value={faq.id} className="border-none px-5">
          <AccordionTrigger className="py-5 text-start text-lg font-medium">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground text-body">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
