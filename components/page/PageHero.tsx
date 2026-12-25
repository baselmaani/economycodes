import type { IconComponent } from "@/components/icons/create-icon";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { GridPattern } from "@/components/marketing/decor/GridPattern";
import { RadialGlow } from "@/components/marketing/decor/RadialGlow";
import { Badge } from "@/components/ui/badge";

/**
 * Header for landing and detail pages: breadcrumbs, eyebrow, H1, a lead that
 * answers the page's main question directly, actions, and an optional visual.
 * On small screens the text always comes first so the H1 and the primary
 * action are on the first screen; a purely decorative visual can be hidden
 * there with `hideVisualOnMobile`.
 *
 * Server-rendered and not animated: it is above the fold and holds the LCP.
 */
export function PageHero({
  breadcrumbs,
  notice,
  brand,
  eyebrow,
  eyebrowIcon: EyebrowIcon,
  title,
  lead,
  actions,
  visual,
  hideVisualOnMobile = false,
  tone = "light",
  children,
  className,
}: {
  breadcrumbs?: ReactNode;
  /** Shown under the breadcrumbs, e.g. a preview banner. */
  notice?: ReactNode;
  /** A product logo above the eyebrow. */
  brand?: ReactNode;
  eyebrow?: string;
  eyebrowIcon?: IconComponent;
  title: string;
  lead?: ReactNode;
  actions?: ReactNode;
  visual?: ReactNode;
  hideVisualOnMobile?: boolean;
  /** "dark" is the homepage's gradient; pass dark-tone breadcrumbs and actions. */
  tone?: "light" | "dark";
  /** Extra content under the actions (e.g. a short facts list). */
  children?: ReactNode;
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <Section
      tone={dark ? "gradient" : "tint"}
      bleed
      className={cn("pt-8 sm:pt-12 lg:pt-16", className)}
    >
      <GridPattern
        className={cn(
          "inset-0 hidden size-full sm:block",
          dark && "text-white/[0.08]",
        )}
      />
      <RadialGlow
        className={
          dark
            ? "-end-40 top-1/3 size-[42rem] -translate-y-1/2 opacity-30"
            : "-end-32 -top-24 size-[32rem] opacity-10"
        }
      />
      <Container size="wide" className="relative">
        {breadcrumbs}
        {notice}
        <div
          className={cn(
            "mt-6 grid items-center gap-10",
            visual && "lg:grid-cols-[1fr_1fr]",
          )}
        >
          <div className="max-w-2xl">
            {brand ? <div className="mb-5">{brand}</div> : null}
            {eyebrow ? (
              <Badge
                className={cn(
                  "h-auto gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold tracking-wide uppercase",
                  dark && "border-white/25 bg-white/10 text-white",
                )}
              >
                {EyebrowIcon ? (
                  <EyebrowIcon size={14} aria-hidden="true" />
                ) : null}
                {eyebrow}
              </Badge>
            ) : null}
            <h1
              className={cn(
                "text-page-h1 mt-4 font-semibold text-balance",
                // Whole words, as on the homepage; phones may hyphenate.
                dark && "sm:hyphens-manual",
              )}
            >
              {title}
            </h1>
            {lead ? (
              <div
                // Not through cn(): tailwind-merge takes text-body for a colour.
                className={`text-body mt-4 max-w-xl ${dark ? "text-white/90" : "text-muted-foreground"}`}
              >
                {lead}
              </div>
            ) : null}
            {actions ? <div className="mt-7">{actions}</div> : null}
            {children}
          </div>
          {visual ? (
            <div className={cn(hideVisualOnMobile && "hidden lg:block")}>
              {visual}
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
