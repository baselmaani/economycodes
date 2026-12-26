import type { AppLocale } from "@/i18n/routing";
import type { Faq } from "@/content/types";
import { buildFaqJsonLd, type FaqPage } from "@/lib/structured-data/faq";
import { cn } from "@/lib/utils";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";

/**
 * FAQ section plus its FAQPage JSON-LD, so structured data only ever
 * describes questions that are visible on the page. Shared questions are
 * marked up only on the page that owns them (faqOwner).
 */
export function FaqBlock({
  faqs,
  locale,
  title,
  page,
  url,
  tone = "base",
  layout = "centered",
  id,
}: {
  faqs: (Pick<Faq, "id" | "question" | "answer"> & {
    scope?: Faq["scope"];
  })[];
  locale: AppLocale;
  title: string;
  /** This page, for the FAQPage markup (see FaqPage). */
  page: FaqPage;
  /** This page's canonical URL. */
  url: string;
  tone?: "base" | "tint" | "card";
  /** "split" is full width from lg up: heading beside the questions. */
  layout?: "centered" | "split";
  id?: string;
}) {
  if (faqs.length === 0) return null;
  const split = layout === "split";
  return (
    <Section tone={tone} id={id} className="scroll-mt-20">
      <JsonLd data={buildFaqJsonLd(faqs, locale, page, url)} />
      <Container
        size={split ? "wide" : "content"}
        className={cn(split && "lg:grid lg:grid-cols-[1fr_2fr] lg:gap-12")}
      >
        <Reveal>
          <h2
            className={cn(
              "text-section-h2 text-center font-semibold text-balance",
              split && "lg:text-start",
            )}
          >
            {title}
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <div
            className={cn(
              "mt-10",
              split &&
                "bg-card rounded-2xl lg:mt-0 [&_[data-slot=accordion-item]:not(:last-child)]:border-b [&_[data-slot=accordion-item]:not(:last-child)]:[border-bottom-style:solid] [&_[data-slot=accordion-trigger]]:items-center",
            )}
          >
            <FaqAccordion faqs={faqs} locale={locale} />
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
