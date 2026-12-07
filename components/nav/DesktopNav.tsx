"use client";

import { ArrowRight, LogIn } from "@/components/icons/lucide";
import { Link } from "@/i18n/navigation";
import type { StaticAppPathname } from "@/i18n/routing";
import { getServiceIcon } from "@/content/service-icons";
import { APP_LOGIN_URL } from "@/content/software";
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
                              className="hover:bg-accent hover:text-accent-foreground group/service-link flex items-start gap-2.5 rounded-lg px-2 py-2 text-sm transition-colors"
                            />
                          }
                        >
                          <span className="bg-secondary text-primary group-hover/service-link:bg-primary group-hover/service-link:text-primary-foreground mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md shadow-sm transition-colors group-hover/service-link:shadow">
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
                            className="hover:bg-accent hover:text-accent-foreground group/service-link flex items-start gap-2.5 rounded-lg px-2 py-2 text-sm transition-colors"
                          />
                        }
                      >
                        <span className="bg-secondary text-primary group-hover/service-link:bg-primary group-hover/service-link:text-primary-foreground mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md shadow-sm transition-colors group-hover/service-link:shadow">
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
            <div className="w-[420px] p-2">
              <ul className="flex flex-col gap-0.5">
                {software.links.map((link) => (
                  <li key={link.routeKey}>
                    <NavigationMenuLink
                      render={
                        <Link
                          href={link.routeKey}
                          className="hover:bg-accent hover:text-accent-foreground flex flex-col gap-0.5 rounded-lg px-3 py-2.5 transition-colors"
                        />
                      }
                    >
                      <span className="text-sm font-semibold">
                        {link.label}
                      </span>
                      <span className="text-muted-foreground text-xs">
                        {link.summary}
                      </span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
              <div className="border-border/70 mt-1 flex items-center justify-between gap-2 border-t px-1 pt-2">
                <NavigationMenuLink
                  render={
                    <a
                      href={software.demoHref}
                      data-cta="nav-book-demo"
                      className="bg-primary text-primary-foreground hover:bg-primary/90 focus:bg-primary/90 hover:text-primary-foreground focus:text-primary-foreground inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold"
                    />
                  }
                >
                  {software.demoLabel}
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="rtl:rotate-180"
                  />
                </NavigationMenuLink>
                <NavigationMenuLink
                  render={
                    <a
                      href={APP_LOGIN_URL}
                      rel="noopener"
                      className="text-primary hover:bg-accent inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold"
                    />
                  }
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
