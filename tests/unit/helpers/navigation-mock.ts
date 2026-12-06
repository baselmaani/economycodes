import { localePathPrefix, routing, type AppLocale } from "@/i18n/routing";

type Href =
  string | { pathname: string; params?: Record<string, string | undefined> };

/**
 * Stand-in for next-intl's getPathname (which can't load outside Next):
 * resolves the localized pathname from i18n/routing.ts, fills in [slug] and
 * adds the locale prefix, like the real one does for this routing config.
 */
export function getPathname({
  locale,
  href,
}: {
  locale: AppLocale;
  href: Href;
}): string {
  const pathname = typeof href === "string" ? href : href.pathname;
  const params = typeof href === "string" ? {} : (href.params ?? {});
  const entry = (
    routing.pathnames as Record<string, string | Record<AppLocale, string>>
  )[pathname];
  if (!entry) throw new Error(`Unknown pathname: ${pathname}`);
  let localized = typeof entry === "string" ? entry : entry[locale];
  for (const [key, value] of Object.entries(params)) {
    localized = localized.replace(`[${key}]`, value ?? "");
  }
  const path = `${localePathPrefix(locale)}${localized === "/" ? "" : localized}`;
  return path || "/";
}
