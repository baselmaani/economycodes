import { CheckCircle2 } from "@/components/icons/lucide";

import { cn } from "@/lib/utils";
import type { LinkContext } from "@/lib/content/links";
import { InlineText } from "@/components/content/InlineText";
import { IconTile } from "@/components/marketing/IconTile";

/** Bulleted list with check icons, for "what's included" style content. */
export function CheckList({
  items,
  className,
  links,
}: {
  items: string[];
  className?: string;
  /** Renders the items' inline links (body lists); plain text without. */
  links?: LinkContext;
}) {
  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3">
          <IconTile icon={CheckCircle2} size="sm" tone="primary" />
          <span className="text-muted-foreground mt-1.5">
            {links ? <InlineText text={item} links={links} /> : item}
          </span>
        </li>
      ))}
    </ul>
  );
}
