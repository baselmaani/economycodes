import { CheckCircle2, CheckIcon } from "@/components/icons/lucide";

import { cn } from "@/lib/utils";
import type { LinkContext } from "@/lib/content/links";
import { InlineText } from "@/components/content/InlineText";
import { IconTile } from "@/components/marketing/IconTile";

/** Bulleted list with check icons, for "what's included" style content. */
export function CheckList({
  items,
  className,
  links,
  variant = "tile",
}: {
  items: string[];
  className?: string;
  /** Renders the items' inline links (body lists); plain text without. */
  links?: LinkContext;
  /** "dot" is a small solid check; "dotDark" the same on navy. */
  variant?: "tile" | "dot" | "dotDark";
}) {
  const dark = variant === "dotDark";
  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3">
          {variant === "tile" ? (
            <IconTile icon={CheckCircle2} size="sm" tone="primary" />
          ) : (
            <span
              className={cn(
                "mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full",
                dark
                  ? "bg-brand-bright text-brand-navy"
                  : "bg-primary text-white",
              )}
            >
              <CheckIcon size={12} strokeWidth={3} aria-hidden="true" />
            </span>
          )}
          <span
            className={cn(
              variant === "tile" && "mt-1.5",
              dark ? "text-white/90" : "text-muted-foreground",
            )}
          >
            {links ? <InlineText text={item} links={links} /> : item}
          </span>
        </li>
      ))}
    </ul>
  );
}
