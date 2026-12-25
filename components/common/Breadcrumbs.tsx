import { ChevronRight } from "@/components/icons/lucide";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import type { StaticAppPathname } from "@/i18n/routing";

export interface BreadcrumbItem {
  label: string;
  /** Static pathname key from routing.pathnames. Omit for the current (last) page. */
  routeKey?: StaticAppPathname;
}

export function Breadcrumbs({
  items,
  label,
  tone = "light",
}: {
  items: BreadcrumbItem[];
  /** Landmark name; defaults to messages nav.breadcrumb in the page's language. */
  label?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  const t = useTranslations("nav");
  return (
    <nav
      aria-label={label ?? t("breadcrumb")}
      className={cn(
        "not-prose text-sm",
        dark ? "text-white/80" : "text-muted-foreground",
      )}
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-1.5">
            {index > 0 && (
              <ChevronRight
                className="rtl:rotate-180"
                size={14}
                aria-hidden="true"
              />
            )}
            {item.routeKey ? (
              <Link
                href={item.routeKey}
                // The padding makes a 44px tap target without moving the row.
                className={cn(
                  "-my-3 inline-flex items-center rounded-sm py-3 transition-colors focus-visible:ring-3 focus-visible:outline-none",
                  dark
                    ? "hover:text-white focus-visible:ring-white/60"
                    : "hover:text-foreground focus-visible:ring-ring",
                )}
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className={dark ? "text-white" : "text-foreground"}
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
