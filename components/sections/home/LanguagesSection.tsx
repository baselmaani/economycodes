import { getTranslations } from "next-intl/server";
import { Languages } from "@/components/icons/lucide";

import { Link } from "@/i18n/navigation";
import { localeNameList } from "@/i18n/locale-names";
import { getLocalized } from "@/lib/i18n-content";
import { getServiceHref } from "@/lib/routes";
import { services } from "@/content/services";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { IconTile } from "@/components/marketing/IconTile";
import { Reveal } from "@/components/motion/Reveal";
import type { SectionProps } from "../types";

/** Swedish, English and Arabic support, linking to the Arabic service. */
export async function LanguagesSection({ locale, content }: SectionProps) {
  const common = await getTranslations({ locale, namespace: "common" });
  const { text } = content;
  const arabicService = services["arabic-speaking-accounting"];

  return (
    <Section tone="gradient" bleed>
      <Container size="narrow" className="relative text-center">
        <Reveal>
          <IconTile icon={Languages} tone="white" className="mx-auto" />
        </Reveal>
        <Reveal delay={80}>
          <h2 className="text-section-h2 mt-5 font-semibold text-balance">
            {getLocalized(text.languagesTitle, locale)}
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="text-body mx-auto mt-4 max-w-2xl text-white/90">
            {getLocalized(text.languagesBody, locale)}
          </p>
        </Reveal>
        <div
          dir="ltr"
          className="mt-5 flex justify-center gap-2 text-sm font-medium text-white/90"
        >
          {localeNameList.map(({ code, name }, index) => (
            <span key={code} className="inline-flex items-center gap-2">
              <Reveal delay={200 + index * 80} className="inline-block">
                <span lang={code}>{name}</span>
              </Reveal>
              {index < localeNameList.length - 1 && (
                <span aria-hidden="true">·</span>
              )}
            </span>
          ))}
        </div>
        <Reveal delay={460}>
          <Link
            href={getServiceHref(locale, arabicService)}
            className="mt-6 inline-block text-sm font-medium text-white underline underline-offset-4 hover:text-white/80"
          >
            {common("readMoreAbout", {
              topic: getLocalized(arabicService.name, locale).toLowerCase(),
            })}
          </Link>
        </Reveal>
      </Container>
    </Section>
  );
}
