"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Globe } from "@/components/icons/lucide";

import { getPathname, usePathname } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { localeNames } from "@/i18n/locale-names";
import { Button } from "@/components/ui/button";

type Hrefs = Record<AppLocale, string>;

/**
 * The same page in another language, as far as the router alone can tell.
 * Detail pages ([slug]) have a different slug in each language, which only
 * the page knows; until the hreflang alternates are read on the client they
 * link to the listing page, which is never a 404.
 */
function fallbackHref(pathname: string, target: AppLocale): string {
  const pathnames = routing.pathnames as Record<string, unknown>;
  const href = pathname.includes("[")
    ? pathname.replace(/\/\[[^\]]+\](?:\/.*)?$/, "")
    : pathname;
  return getPathname({
    locale: target,
    // @ts-expect-error -- narrowed to a static pathname by the `in` check
    href: href in pathnames ? href : "/",
  });
}

/**
 * The hreflang alternates the page itself declares hold the right URL for
 * every language it exists in, slug included.
 */
function readAlternate(target: AppLocale): string | null {
  const link = document.querySelector<HTMLLinkElement>(
    `link[rel="alternate"][hreflang="${target}"]`,
  );
  if (!link?.href) return null;
  const url = new URL(link.href, window.location.href);
  return `${url.pathname}${window.location.search}${window.location.hash}`;
}

/**
 * Resolves once the page's hreflang alternates are in the head. Right after a
 * client-side navigation the new page's metadata arrives a moment after its
 * content, and the head briefly has none.
 */
function whenAlternatesReady(timeoutMs = 1500): Promise<void> {
  const ready = () =>
    document.head.querySelector('link[rel="alternate"][hreflang]') !== null;
  if (ready()) return Promise.resolve();
  return new Promise((resolve) => {
    const observer = new MutationObserver(() => {
      if (!ready()) return;
      observer.disconnect();
      clearTimeout(timer);
      resolve();
    });
    const timer = setTimeout(() => {
      observer.disconnect();
      resolve();
    }, timeoutMs);
    observer.observe(document.head, { childList: true, subtree: true });
  });
}

/** All alternates as one string, so the snapshot compares by value. */
function readAlternates(): string {
  return JSON.stringify(routing.locales.map(readAlternate));
}

// The <head> alternates change with the page, which re-renders this
// component anyway (usePathname), so there is nothing to subscribe to.
function subscribe(): () => void {
  return () => {};
}

/**
 * Language links as real <a href hreflang> elements, rendered on the server
 * so crawlers that only follow links still reach /en and /ar. A disclosure
 * rather than a menu: it holds links, not commands.
 */
export function LanguageSwitcher() {
  const t = useTranslations("nav");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  // Read again when the list opens: after a client-side navigation the head
  // may have been updated after this component last rendered.
  const [openedAlternates, setOpenedAlternates] = useState<string | null>(null);
  const alternates = useSyncExternalStore(subscribe, readAlternates, () =>
    JSON.stringify(routing.locales.map(() => null)),
  );
  const resolved = JSON.parse(openedAlternates ?? alternates) as (
    string | null
  )[];
  const hrefs = Object.fromEntries(
    routing.locales.map((code, i) => [
      code,
      resolved[i] ?? fallbackHref(pathname, code),
    ]),
  ) as Hrefs;

  const router = useRouter();

  function close() {
    setOpen(false);
    setOpenedAlternates(null);
  }

  /**
   * The rendered href serves crawlers and new tabs. A plain click follows the
   * alternate the head holds once the page's metadata is in, which after a
   * client-side navigation can be a moment after the list was opened.
   */
  function onLinkClick(event: React.MouseEvent, code: AppLocale) {
    close();
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    void whenAlternatesReady().then(() => {
      router.push(readAlternate(code) ?? fallbackHref(pathname, code));
    });
  }

  useEffect(() => {
    if (!open) return;
    function dismiss() {
      setOpen(false);
      setOpenedAlternates(null);
    }
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) dismiss();
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      dismiss();
      buttonRef.current?.focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <Button
        ref={buttonRef}
        variant="outline"
        size="sm"
        // Starts with the visible text so voice-control users can say it.
        aria-label={`${localeNames[locale]} – ${t("languageLabel")}`}
        aria-expanded={open}
        aria-controls={listId}
        // 44px tall on touch screens, the compact size beside the desktop nav.
        className="h-11 gap-1.5 lg:h-9"
        onClick={() => {
          if (open) {
            close();
          } else {
            setOpenedAlternates(readAlternates());
            setOpen(true);
          }
        }}
      >
        <Globe size={16} aria-hidden="true" />
        <span lang={locale}>{localeNames[locale]}</span>
      </Button>
      <ul
        id={listId}
        hidden={!open}
        className="bg-popover text-popover-foreground ring-foreground/10 absolute end-0 top-full z-50 mt-2 flex min-w-40 flex-col gap-0.5 rounded-lg p-1 shadow-lg ring-1"
      >
        {routing.locales.map((code) => (
          <li key={code}>
            <NextLink
              href={hrefs[code]}
              hrefLang={code}
              lang={code}
              prefetch={false}
              aria-current={code === locale ? "page" : undefined}
              onClick={(event) => onLinkClick(event, code)}
              className="hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:ring-ring flex min-h-11 items-center rounded-md px-3 text-sm outline-none focus-visible:ring-2 aria-[current=page]:font-semibold"
            >
              {localeNames[code]}
            </NextLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
