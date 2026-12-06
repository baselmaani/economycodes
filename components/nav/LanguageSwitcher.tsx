"use client";

import { useParams, useRouter as useNextRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Globe } from "lucide-react";

import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const localeNames: Record<AppLocale, string> = {
  sv: "Svenska",
  en: "English",
  ar: "العربية",
};

export function LanguageSwitcher() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const nextRouter = useNextRouter();

  function onSelect(nextLocale: AppLocale) {
    if (nextLocale === locale) return;

    // Detail pages (articles, services, offices) have a different slug in
    // each language, so swapping only the locale would keep this language's
    // slug and 404. Their hreflang alternates already hold the right URL
    // for every language; use it when the page has one.
    const alternate = document.querySelector<HTMLLinkElement>(
      `link[rel="alternate"][hreflang="${nextLocale}"]`,
    );
    if (alternate?.href) {
      const target = new URL(alternate.href, window.location.href);
      // The path already carries its locale prefix, so it bypasses
      // next-intl's router, which would add another one.
      nextRouter.replace(
        `${target.pathname}${window.location.search}${window.location.hash}`,
      );
      return;
    }

    // A detail page whose content isn't translated into the target language
    // (it has hreflang alternates, but none for that language): go to its
    // listing page there. Keeping the slug would request a page that doesn't
    // exist.
    const untranslated =
      pathname.includes("[slug]") &&
      document.querySelector('link[rel="alternate"][hreflang]') !== null;
    if (untranslated) {
      const parent = pathname.replace(/\/\[slug\]$/, "");
      router.replace(
        // @ts-expect-error -- narrowed to a static pathname by the `in` check
        parent in routing.pathnames ? parent : "/",
        { locale: nextLocale },
      );
      return;
    }

    router.replace(
      // @ts-expect-error -- next-intl validates params against the resolved pathname at runtime
      { pathname, params },
      { locale: nextLocale },
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            // Starts with the visible text so voice-control users can say it.
            aria-label={`${localeNames[locale as AppLocale]} – ${t("languageLabel")}`}
            className="gap-1.5"
          />
        }
      >
        <Globe size={16} aria-hidden="true" />
        {localeNames[locale as AppLocale]}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {routing.locales.map((code) => (
          <DropdownMenuItem
            key={code}
            onClick={() => onSelect(code)}
            aria-current={code === locale ? "true" : undefined}
          >
            {localeNames[code]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
