import type { AppLocale } from "@/i18n/routing";
import type { Faq } from "@/content/types";
import { buildFaqJsonLd, type FaqPage } from "@/lib/structured-data/faq";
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
  tone?: "base" | "tint";
  id?: string;
}) {
  if (faqs.length === 0) return null;
  return (
    <Section tone={tone} id={id} className="scroll-mt-20">
      <JsonLd data={buildFaqJsonLd(faqs, locale, page, url)} />
      <Container size="content">
        <Reveal>
          <h2 className="text-section-h2 text-center font-semibold text-balance">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-10">
            <FaqAccordion faqs={faqs} locale={locale} />
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
