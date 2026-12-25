import NextLink from "next/link";
import { ArrowDown, ArrowRight, LogIn } from "@/components/icons/lucide";

import type { AppLocale } from "@/i18n/routing";
import { getInquiryHref } from "@/lib/contact-links";
import { getLocalized } from "@/lib/i18n-content";
import { cn } from "@/lib/utils";
import { getBoknovaUrl, type BoknovaPageKey } from "@/content/boknova";
import { APP_LOGIN_URL } from "@/content/software";
import { softwareCommon } from "@/content/software-pages";
import { buttonVariants } from "@/components/ui/button";

/** Boknova's own site first, then a demo with us; features and login as quiet links. */
export function SoftwareCtas({
  locale,
  boknova,
  featuresAnchor,
  tone = "light",
  className,
}: {
  locale: AppLocale;
  /** The boknova.se page the main button opens. */
  boknova: BoknovaPageKey;
  /** In-page id for "Se funktioner"; omitted where there's no feature overview. */
  featuresAnchor?: string;
  /** "dark" on gradient backgrounds. */
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  const quietLink = cn(
    "inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:outline-none",
    dark
      ? "text-white/85 hover:text-white focus-visible:ring-white/60"
      : "text-muted-foreground hover:text-primary focus-visible:ring-ring",
  );

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-5 gap-y-3",
        dark && "justify-center",
        className,
      )}
    >
      {/* Real links styled as buttons: Base UI's Button would give them role="button". */}
      <a
        href={getBoknovaUrl(boknova, locale)}
        rel="noopener"
        className={cn(
          buttonVariants({ variant: dark ? "secondary" : "shine", size: "lg" }),
          "gap-2",
        )}
        data-cta="try-boknova"
      >
        {getLocalized(softwareCommon.tryBoknova, locale)}
        <ArrowRight size={18} aria-hidden="true" className="rtl:rotate-180" />
      </a>
      <NextLink
        href={getInquiryHref(locale, "demo")}
        // cn() drops base classes the variant overrides (border, text size).
        className={cn(
          buttonVariants({ variant: "outline", size: "lg" }),
          dark &&
            "border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white",
        )}
        data-cta="book-demo"
      >
        {getLocalized(softwareCommon.bookDemo, locale)}
      </NextLink>
      {featuresAnchor ? (
        <a href={`#${featuresAnchor}`} className={quietLink}>
          {getLocalized(softwareCommon.seeFeatures, locale)}
          <ArrowDown size={16} aria-hidden="true" />
        </a>
      ) : null}
      <a
        href={APP_LOGIN_URL}
        rel="noopener"
        className={quietLink}
        data-cta="log-in"
      >
        <LogIn size={16} aria-hidden="true" className="rtl:-scale-x-100" />
        {getLocalized(softwareCommon.logIn, locale)}
      </a>
    </div>
  );
}
