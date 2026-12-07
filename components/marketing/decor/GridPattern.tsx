import { useId } from "react";

import { cn } from "@/lib/utils";

/**
 * Restrained dot-grid decoration, brand-navy at very low opacity. Purely
 * presentational (aria-hidden), no data, no layout impact.
 */
export function GridPattern({ className }: { className?: string }) {
  // Unique per instance: with a fixed id, a second grid on the page resolved
  // url(#…) to the first one's pattern (and its colour).
  const id = `eco-grid-${useId().replace(/:/g, "")}`;

  return (
    <svg
      aria-hidden="true"
      className={cn(
        "text-brand-navy/[0.06] pointer-events-none absolute animate-[eco-grid-drift_20s_ease-in-out_infinite_alternate]",
        className,
      )}
    >
      <defs>
        <pattern id={id} width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.5" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
