"use client";

import Image from "next/image";

import { ArrowRight, LogIn } from "@/components/icons/lucide";
import { Link } from "@/i18n/navigation";
import type { StaticAppPathname } from "@/i18n/routing";
import { getServiceIcon } from "@/content/service-icons";
import { APP_LOGIN_URL, SOFTWARE_NAME } from "@/content/software";
import { softwareIcons } from "@/components/software/feature-icons";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { NavLink } from "@/components/nav/NavLink";
import type {
  BoknovaMenuCopy,
  MobileOfferingMenu,
  MobileServiceGroup,
  MobileSoftwareLink,
} from "@/components/nav/MobileMenu";

const TRIGGER_CLASS =
  "text-foreground/75 hover:text-foreground hover:bg-background/80 focus:bg-background/80 data-open:bg-background data-open:text-primary data-open:hover:bg-background data-open:focus:bg-background data-popup-open:bg-background data-popup-open:text-primary data-popup-open:hover:bg-background h-9 rounded-full px-3 xl:px-4 data-open:shadow-sm data-popup-open:shadow-sm";

// Pill items inside a tinted track; the active page lifts out as a white chip.
// Tighter padding below xl so the four offerings fit at 1024px.
const DESKTOP_LINK_CLASS =
  "text-foreground/75 hover:text-foreground focus:text-foreground hover:bg-background/80 focus:bg-background/80 data-[active]:bg-background data-[active]:text-primary h-9 rounded-full px-3 py-0 text-sm whitespace-nowrap xl:px-4 font-medium data-[active]:font-semibold data-[active]:shadow-sm";

/** Links on the Boknova card's blue background. */
const ON_DARK_CLASS =
  "text-white hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white focus-visible:ring-white/60";

export interface DesktopNavProps {
  menuLabel: string;
  accounting: {
    label: string;
    whoDoesIt: string;
    allLabel: string;
    groups: MobileServiceGroup[];
    officesLabel: string;
    offices: {
      id: string;
      label: string;
      href: { pathname: "/redovisningsbyra/[slug]"; params: { slug: string } };
    }[];
    /** Link text for /redovisningsbyra, the all-of-Sweden page. */
    allSwedenLabel: string;
    insightsLabel: string;
  };
  /** Marketing and development: one flat dropdown of services each. */
  flatMenus: (MobileOfferingMenu & { whoDoesIt: string })[];
  software: {
    label: string;
    whoDoesIt: string;
    allLabel: string;
    boknova: BoknovaMenuCopy;
    links: MobileSoftwareLink[];
    demoLabel: string;
    /** /kontakt with the demo topic preselected (lib/contact-links). */
    demoHref: string;
    logInLabel: string;
  };
  /** Plain top-level links (Om Hadi), shown from xl. */
  plainLinks: { routeKey: StaticAppPathname; label: string }[];
}

/**
 * The desktop menu with its four dropdowns. A client component fed compact,
 * already-localized data by the server Header: rendered on the server like
 * before (every link is in the HTML, panels kept mounted for crawlers), but
 * the RSC payload carries this data once instead of the whole menu tree
 * with its class strings on every page.
 */
export function DesktopNav({
  menuLabel,
  accounting,
  flatMenus,
  software,
  plainLinks,
}: DesktopNavProps) {
  return (
    // "Hem" is left out on desktop: the logo links to the homepage.
    <NavigationMenu className="hidden lg:flex" aria-label={menuLabel}>
      <NavigationMenuList className="bg-secondary/70 ring-border/60 gap-0.5 rounded-full p-1 ring-1">
        <NavigationMenuItem>
          <NavigationMenuTrigger className={TRIGGER_CLASS}>
            {accounting.label}
          </NavigationMenuTrigger>
          <NavigationMenuContent keepMounted>
            <div className="w-[700px]">
              <div className="border-border/70 flex items-center justify-between border-b px-5 py-3">
                <span className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                  {accounting.whoDoesIt}
                </span>
                <NavigationMenuLink
                  render={
                    <Link
                      href="/tjanster"
                      className="text-primary group/all-services inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold"
                    />
                  }
                >
                  {accounting.allLabel}
                  <ArrowRight
                    size={13}
                    aria-hidden="true"
                    className="transition-transform group-hover/all-services:translate-x-0.5 rtl:rotate-180 rtl:group-hover/all-services:-translate-x-0.5"
                  />
                </NavigationMenuLink>
              </div>
              <div className="divide-border/70 grid grid-cols-3 divide-x p-2">
                {accounting.groups.map(({ group, label, services }) => (
                  <div
                    key={group}
                    className="flex flex-col gap-0.5 px-2.5 py-2"
                  >
                    <span className="text-muted-foreground px-2 pt-1 pb-2 text-xs font-semibold tracking-wide uppercase">
                      {label}
                    </span>
                    {services.map((service) => {
                      const Icon = getServiceIcon(service.key);
                      return (
                        <NavigationMenuLink
                          key={service.key}
                          render={
                            <Link
                              href={service.href}
                              className="hover:bg-accent hover:text-accent-foreground flex items-start gap-2.5 rounded-lg px-2 py-2 text-sm transition-colors"
                            />
                          }
                        >
                          <span className="menu-icon mt-0.5 size-7 rounded-md">
                            <Icon size={15} aria-hidden="true" />
                          </span>
                          <span className="pt-1">{service.name}</span>
                        </NavigationMenuLink>
                      );
                    })}
                  </div>
                ))}
              </div>
              {/* Offices and guides: local landing pages and articles
                        need a sitewide link, not only the footer address. */}
              <div className="border-border/70 flex flex-wrap items-center gap-x-1 gap-y-1 border-t px-5 py-2.5">
                <span className="text-muted-foreground me-1 text-xs font-semibold tracking-wide uppercase">
                  {accounting.officesLabel}
                </span>
                {accounting.offices.map((office) => (
                  <NavigationMenuLink
                    key={office.id}
                    render={
                      <Link
                        href={office.href}
                        className="text-foreground/80 hover:text-primary rounded-md px-2 py-1 text-xs font-medium"
                      />
                    }
                  >
                    {office.label}
                  </NavigationMenuLink>
                ))}
                <NavigationMenuLink
                  render={
                    <Link
                      href="/redovisningsbyra"
                      className="text-foreground/80 hover:text-primary rounded-md px-2 py-1 text-xs font-medium"
                    />
                  }
                >
                  {accounting.allSwedenLabel}
                </NavigationMenuLink>
                <NavigationMenuLink
                  render={
                    <Link
                      href="/artiklar"
                      className="text-primary ms-auto rounded-md px-2 py-1 text-xs font-semibold"
                    />
                  }
                >
                  {accounting.insightsLabel}
                </NavigationMenuLink>
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        {flatMenus.map((menu) => (
          <NavigationMenuItem key={menu.key}>
            <NavigationMenuTrigger className={TRIGGER_CLASS}>
              {menu.label}
            </NavigationMenuTrigger>
            <NavigationMenuContent keepMounted>
              <div className="w-[560px]">
                <div className="border-border/70 flex items-center justify-between border-b px-5 py-3">
                  <span className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                    {menu.whoDoesIt}
                  </span>
                  <NavigationMenuLink
                    render={
                      <Link
                        href={menu.hubRoute}
                        className="text-primary group/all-offering inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold"
                      />
                    }
                  >
                    {menu.hubLabel}
                    <ArrowRight
                      size={13}
                      aria-hidden="true"
                      className="transition-transform group-hover/all-offering:translate-x-0.5 rtl:rotate-180 rtl:group-hover/all-offering:-translate-x-0.5"
                    />
                  </NavigationMenuLink>
                </div>
                <div className="grid grid-cols-2 gap-0.5 p-3">
                  {menu.services.map((service) => {
                    const Icon = getServiceIcon(service.key);
                    return (
                      <NavigationMenuLink
                        key={service.key}
                        render={
                          <Link
                            href={service.href}
                            className="hover:bg-accent hover:text-accent-foreground flex items-start gap-2.5 rounded-lg px-2 py-2 text-sm transition-colors"
                          />
                        }
                      >
                        <span className="menu-icon mt-0.5 size-7 rounded-md">
                          <Icon size={15} aria-hidden="true" />
                        </span>
                        <span className="pt-1">{service.name}</span>
                      </NavigationMenuLink>
                    );
                  })}
                </div>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
        <NavigationMenuItem>
          <NavigationMenuTrigger className={TRIGGER_CLASS}>
            {software.label}
          </NavigationMenuTrigger>
          <NavigationMenuContent keepMounted>
            <div className="w-[680px]">
              <div className="border-border/70 flex items-center justify-between border-b px-5 py-3">
                <span className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                  {software.whoDoesIt}
                </span>
                <NavigationMenuLink
                  render={
                    <Link
                      href="/bokforingsprogram"
                      className="text-primary group/all-software inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold"
                    />
                  }
                >
                  {software.allLabel}
                  <ArrowRight
                    size={13}
                    aria-hidden="true"
                    className="transition-transform group-hover/all-software:translate-x-0.5 rtl:rotate-180 rtl:group-hover/all-software:-translate-x-0.5"
                  />
                </NavigationMenuLink>
              </div>
              <div className="grid grid-cols-[1fr_244px] gap-3 p-3">
                <ul className="flex flex-col gap-0.5">
                  {software.links.map((link) => {
                    const Icon = softwareIcons[link.key];
                    return (
                      <li key={link.routeKey}>
                        <NavigationMenuLink
                          className="hover:bg-accent hover:text-accent-foreground items-start gap-3 px-2 py-2.5"
                          render={<Link href={link.routeKey} />}
                        >
                          <span className="menu-icon size-9 rounded-lg">
                            <Icon size={18} aria-hidden="true" />
                          </span>
                          <span className="flex flex-col gap-0.5">
                            <span className="font-semibold">{link.label}</span>
                            <span className="text-muted-foreground text-xs leading-snug">
                              {link.summary}
                            </span>
                          </span>
                        </NavigationMenuLink>
                      </li>
                    );
                  })}
                </ul>
                <div className="from-brand-navy to-primary flex flex-col rounded-lg bg-gradient-to-br p-5 text-white">
                  <Image
                    src="/media/optimized/boknova-mark.webp"
                    alt=""
                    width={48}
                    height={48}
                    className="size-12"
                  />
                  <p className="mt-4 text-xl font-semibold">{SOFTWARE_NAME}</p>
                  <p className="mt-1 text-sm text-white/85">
                    {software.boknova.madeBy}
                  </p>
                  <div className="mt-auto flex flex-col gap-2 pt-6">
                    <NavigationMenuLink
                      className="text-primary hover:text-primary focus:text-primary justify-center bg-white px-3 py-2.5 font-semibold hover:bg-white/90 focus:bg-white/90 focus-visible:ring-white/60"
                      render={
                        <a
                          href={software.boknova.href}
                          rel="noopener"
                          data-cta="nav-try-boknova"
                        />
                      }
                    >
                      {software.boknova.tryLabel}
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="rtl:rotate-180"
                      />
                    </NavigationMenuLink>
                    <NavigationMenuLink
                      className={`justify-center border border-white/40 px-3 py-2.5 font-semibold ${ON_DARK_CLASS}`}
                      render={
                        <a href={software.demoHref} data-cta="nav-book-demo" />
                      }
                    >
                      {software.demoLabel}
                    </NavigationMenuLink>
                    <NavigationMenuLink
                      className={`justify-center px-3 py-2 font-medium ${ON_DARK_CLASS}`}
                      render={<a href={APP_LOGIN_URL} rel="noopener" />}
                    >
                      <LogIn
                        size={15}
                        aria-hidden="true"
                        className="rtl:-scale-x-100"
                      />
                      {software.logInLabel}
                    </NavigationMenuLink>
                  </div>
                </div>
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        {/* Kontakt is left out: the "Kontakta oss" button beside the nav covers it. */}
        {plainLinks.map((link) => (
          // Plain links (Om Hadi) only from xl: below that the four
          // offering dropdowns take the room; the footer links them.
          <NavigationMenuItem key={link.routeKey} className="hidden xl:block">
            <NavigationMenuLink
              className={DESKTOP_LINK_CLASS}
              render={<NavLink href={link.routeKey} />}
            >
              {link.label}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
