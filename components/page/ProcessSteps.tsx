import type { AppLocale } from "@/i18n/routing";
import { getLocalized } from "@/lib/i18n-content";
import { cn } from "@/lib/utils";
import type { Localized } from "@/content/types";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/marketing/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

/** Numbered "how it works" steps in a four-column grid. */
export function ProcessSteps({
  locale,
  title,
  lead,
  steps,
  tone = "base",
  connected = false,
  id,
}: {
  locale: AppLocale;
  title: string;
  lead?: string;
  steps: { title: Localized<string>; body: Localized<string> }[];
  tone?: "base" | "tint";
  /** Solid numbered circles joined by a line, as on the service pages. */
  connected?: boolean;
  id?: string;
}) {
  return (
    <Section tone={tone} id={id} className="scroll-mt-20">
      <Container size="wide">
        <Reveal>
          <SectionHeading title={title} lead={lead} />
        </Reveal>
        <Reveal delay={120}>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li
                key={index}
                className={cn(
                  "flex flex-col gap-3",
                  connected && "group relative",
                )}
              >
                {connected ? (
                  <>
                    {/* From this circle to the next; the gap is gap-8. */}
                    <span
                      aria-hidden="true"
                      className="bg-primary/25 absolute start-15 -end-5 top-6 hidden h-0.5 group-last:hidden lg:block lg:group-last:hidden"
                    />
                    <span
                      dir="ltr"
                      aria-hidden="true"
                      className="bg-primary mb-2 flex size-12 items-center justify-center rounded-full text-lg font-semibold text-white"
                    >
                      {index + 1}
                    </span>
                  </>
                ) : (
                  <span
                    dir="ltr"
                    aria-hidden="true"
                    className="text-primary/25 -mb-2 text-5xl font-bold"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                )}
                <h3 className="font-semibold">
                  {getLocalized(step.title, locale)}
                </h3>
                <p className="text-muted-foreground text-body">
                  {getLocalized(step.body, locale)}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </Section>
  );
}
