import Image from "next/image";
import { ArrowRight } from "@/components/icons/lucide";

import type { AppLocale } from "@/i18n/routing";
import { getLocalized } from "@/lib/i18n-content";
import { getBoknovaUrl, type BoknovaPageKey } from "@/content/boknova";
import { softwareCommon } from "@/content/software-pages";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";

/** Who makes Boknova, with a link to the matching page on boknova.se. */
export function BoknovaBand({
  locale,
  boknova,
  tone = "base",
}: {
  locale: AppLocale;
  boknova: BoknovaPageKey;
  tone?: "base" | "card";
}) {
  return (
    <Section tone={tone}>
      <Container>
        <Reveal>
          <div className="border-border bg-card flex flex-col items-start gap-6 rounded-3xl border p-7 shadow-md sm:p-9 lg:flex-row lg:items-center lg:gap-8">
            <Image
              src="/media/optimized/boknova-mark.webp"
              alt=""
              width={72}
              height={72}
              className="size-18 shrink-0"
            />
            <div className="flex-1">
              <h2 className="text-2xl font-semibold">
                {getLocalized(softwareCommon.bandTitle, locale)}
              </h2>
              <p className="text-muted-foreground text-body mt-2 max-w-3xl">
                {getLocalized(softwareCommon.bandBody, locale)}
              </p>
            </div>
            <a
              href={getBoknovaUrl(boknova, locale)}
              rel="noopener"
              data-cta="boknova-band"
              className={buttonVariants({
                variant: "shine",
                size: "lg",
                className: "gap-2",
              })}
            >
              {getLocalized(softwareCommon.visitBoknova, locale)}
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="rtl:rotate-180"
              />
            </a>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
