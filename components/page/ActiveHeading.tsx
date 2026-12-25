"use client";

import { useEffect } from "react";

/**
 * Marks the link of the section being read in a server-rendered table of
 * contents (aria-current, which the links style). Takes only the nav's id,
 * so the headings aren't sent to the browser a second time as props.
 */
export function ActiveHeading({ navId }: { navId: string }) {
  useEffect(() => {
    const nav = document.getElementById(navId);
    if (!nav || typeof IntersectionObserver === "undefined") return;
    const links = [...nav.querySelectorAll<HTMLAnchorElement>("a[href^='#']")];
    const headings = links.map((link) =>
      document.getElementById(decodeURIComponent(link.hash.slice(1))),
    );

    const update = () => {
      // The last heading above the upper third of the window.
      const line = window.innerHeight / 3;
      const active = headings.findLastIndex(
        (heading) => heading && heading.getBoundingClientRect().top < line,
      );
      links.forEach((link, index) => {
        if (index === active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };

    // Fires only as a heading crosses that line, not on every scroll event.
    const observer = new IntersectionObserver(update, {
      rootMargin: "0px 0px -66.6% 0px",
    });
    for (const heading of headings) if (heading) observer.observe(heading);
    return () => observer.disconnect();
  }, [navId]);

  return null;
}
